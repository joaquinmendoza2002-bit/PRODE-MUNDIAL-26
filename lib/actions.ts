'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { prisma } from './db'
import { SESSION_COOKIE, TOURNAMENT_CUTOFF, SPECIAL_POINTS } from './constants'
import { getCurrentUser } from './auth'

function generarToken(): string {
  const caracteres = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let token = ''
  for (let i = 0; i < 12; i++) {
    token += caracteres[Math.floor(Math.random() * caracteres.length)]
  }
  return token
}

export async function loginAction(formData: FormData) {
  const username = (formData.get('username') as string)?.trim()
  const emoji = formData.get('emoji') as string

  if (!username || username.length < 2) {
    return { error: 'El nombre de usuario debe tener al menos 2 caracteres.' }
  }
  if (username.length > 20) {
    return { error: 'El nombre de usuario no puede tener más de 20 caracteres.' }
  }
  if (!emoji) {
    return { error: 'Elegí un avatar para continuar.' }
  }

  let user = await prisma.user.findUnique({ where: { username } })

  if (!user) {
    user = await prisma.user.create({ data: { username, emoji } })
  }

  cookies().set(SESSION_COOKIE, user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  })

  redirect('/dashboard')
}

export async function logoutAction() {
  cookies().delete(SESSION_COOKIE)
  redirect('/login')
}

export async function crearGrupoAction(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const name = (formData.get('name') as string)?.trim()
  const emoji = formData.get('emoji') as string

  if (!name || name.length < 2) {
    return { error: 'El nombre del grupo debe tener al menos 2 caracteres.' }
  }
  if (name.length > 30) {
    return { error: 'El nombre del grupo no puede tener más de 30 caracteres.' }
  }
  if (!emoji) {
    return { error: 'Elegí un avatar para el grupo.' }
  }

  let token = generarToken()
  let intentos = 0
  while (intentos < 5) {
    const existe = await prisma.group.findUnique({ where: { token } })
    if (!existe) break
    token = generarToken()
    intentos++
  }

  const grupo = await prisma.group.create({
    data: {
      name,
      emoji,
      token,
      members: {
        create: { userId: user.id, role: 'admin' },
      },
    },
  })

  redirect(`/group/${grupo.id}`)
}

export async function unirseGrupoAction(token: string) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const grupo = await prisma.group.findUnique({
    where: { token },
    include: { members: true },
  })

  if (!grupo) {
    return { error: 'El link de invitación no es válido.' }
  }

  const yaEsMiembro = grupo.members.some((m) => m.userId === user.id)
  if (yaEsMiembro) {
    redirect(`/group/${grupo.id}`)
  }

  await prisma.userGroup.create({
    data: {
      userId: user.id,
      groupId: grupo.id,
      role: 'member',
    },
  })

  redirect(`/group/${grupo.id}`)
}

export async function guardarPrediccion(matchId: string, homeGoals: number, awayGoals: number) {
  const user = await getCurrentUser()
  if (!user) return { error: 'No autenticado.' }

  if (!Number.isInteger(homeGoals) || !Number.isInteger(awayGoals)) {
    return { error: 'Los goles deben ser números enteros.' }
  }
  if (homeGoals < 0 || awayGoals < 0 || homeGoals > 99 || awayGoals > 99) {
    return { error: 'Goles inválidos.' }
  }

  const partido = await prisma.match.findUnique({ where: { id: matchId } })
  if (!partido) return { error: 'Partido no encontrado.' }
  if (new Date() >= partido.matchDate) {
    return { error: 'Este partido ya empezó, no podés modificar tu predicción.' }
  }

  await prisma.prediction.upsert({
    where: { userId_matchId: { userId: user.id, matchId } },
    create: { userId: user.id, matchId, homeGoals, awayGoals },
    update: { homeGoals, awayGoals },
  })

  revalidatePath('/group', 'layout')
  return { success: true }
}

export async function cargarResultado(matchId: string, homeGoals: number, awayGoals: number) {
  const user = await getCurrentUser()
  if (!user) return { error: 'No autenticado.' }
  if (!user.isAdmin) return { error: 'No tenés permisos de administrador.' }

  if (!Number.isInteger(homeGoals) || !Number.isInteger(awayGoals)) {
    return { error: 'Los goles deben ser números enteros.' }
  }
  if (homeGoals < 0 || awayGoals < 0 || homeGoals > 99 || awayGoals > 99) {
    return { error: 'Goles inválidos.' }
  }

  await prisma.match.update({
    where: { id: matchId },
    data: { homeGoals, awayGoals },
  })

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function guardarPrediccionEspecial(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) return { error: 'No autenticado.' }

  const groupId = formData.get('groupId') as string
  const category = formData.get('category') as string
  const value = (formData.get('value') as string)?.trim()

  if (!value) return { error: 'Elegí una opción.' }

  if (new Date() >= TOURNAMENT_CUTOFF) {
    return { error: 'El torneo ya comenzó, no podés modificar tus predicciones especiales.' }
  }

  const membership = await prisma.userGroup.findUnique({
    where: { userId_groupId: { userId: user.id, groupId } },
  })
  if (!membership) return { error: 'No pertenecés a este grupo.' }

  await prisma.specialPrediction.upsert({
    where: { userId_groupId_category: { userId: user.id, groupId, category } },
    create: { userId: user.id, groupId, category, value },
    update: { value },
  })

  revalidatePath(`/group/${groupId}/especiales`)
  return { success: true }
}

export async function cargarResultadoEspecial(formData: FormData) {
  const user = await getCurrentUser()
  if (!user) return { error: 'No autenticado.' }
  if (!user.isAdmin) return { error: 'No tenés permisos de administrador.' }

  const category = formData.get('category') as string
  const value = (formData.get('value') as string)?.trim()

  if (!value) {
    await prisma.specialResult.deleteMany({ where: { category } })
    revalidatePath('/', 'layout')
    return { success: true }
  }

  await prisma.specialResult.upsert({
    where: { category },
    create: { category, value },
    update: { value },
  })

  revalidatePath('/', 'layout')
  return { success: true }
}

export async function borrarResultado(matchId: string) {
  const user = await getCurrentUser()
  if (!user) return { error: 'No autenticado.' }
  if (!user.isAdmin) return { error: 'No tenés permisos de administrador.' }

  await prisma.match.update({
    where: { id: matchId },
    data: { homeGoals: null, awayGoals: null },
  })

  revalidatePath('/', 'layout')
  return { success: true }
}
