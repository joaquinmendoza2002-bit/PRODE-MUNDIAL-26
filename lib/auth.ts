import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { prisma } from './db'
import { SESSION_COOKIE } from './constants'

export async function getCurrentUser() {
  const cookieStore = cookies()
  const userId = cookieStore.get(SESSION_COOKIE)?.value

  if (!userId) return null

  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  return user
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}
