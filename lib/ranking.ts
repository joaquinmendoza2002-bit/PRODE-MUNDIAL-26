import { prisma } from './db'
import { calcularPuntos } from './points'
import { SPECIAL_POINTS, TOURNAMENT_CUTOFF } from './constants'

export type RankingEntry = {
  userId: string
  user: { id: string; username: string; emoji: string }
  role: string
  joinedAt: Date
  puntos: number
  predichas: number
  exactas: number
  parciales: number
  maxPosible: number
}

export async function calcularRanking(groupId: string): Promise<RankingEntry[]> {
  const miembros = await prisma.userGroup.findMany({
    where: { groupId },
    include: { user: true },
    orderBy: { joinedAt: 'asc' },
  })
  const userIds = miembros.map((m) => m.userId)

  const todasPredicciones = await prisma.prediction.findMany({
    where: { userId: { in: userIds } },
    include: { match: true },
  })

  const specialPreds = await prisma.specialPrediction.findMany({
    where: { groupId, userId: { in: userIds } },
  })
  const specialResults = await prisma.specialResult.findMany()
  const resultMap: Record<string, string> = {}
  for (const r of specialResults) resultMap[r.category] = r.value

  type Stats = {
    puntos: number
    predichas: number
    exactas: number
    parciales: number
    predsEnEspera: number
    specialPendingPts: number
  }

  const map: Record<string, Stats> = {}
  for (const uid of userIds) {
    map[uid] = { puntos: 0, predichas: 0, exactas: 0, parciales: 0, predsEnEspera: 0, specialPendingPts: 0 }
  }

  for (const p of todasPredicciones) {
    const s = map[p.userId]
    if (!s) continue
    s.predichas++
    if (p.match.homeGoals === null || p.match.awayGoals === null) {
      s.predsEnEspera++
      continue
    }
    const pts = calcularPuntos(p.homeGoals, p.awayGoals, p.match.homeGoals, p.match.awayGoals)
    s.puntos += pts
    if (pts === 3) s.exactas++
    else if (pts > 0) s.parciales++
  }

  const torneoEmpezado = new Date() >= TOURNAMENT_CUTOFF
  for (const sp of specialPreds) {
    const s = map[sp.userId]
    if (!s) continue
    const official = resultMap[sp.category]
    if (official) {
      if (sp.value === official) s.puntos += SPECIAL_POINTS[sp.category] ?? 0
    } else if (!torneoEmpezado) {
      s.specialPendingPts += SPECIAL_POINTS[sp.category] ?? 0
    }
  }

  return miembros
    .map((m) => {
      const s = map[m.userId] ?? { puntos: 0, predichas: 0, exactas: 0, parciales: 0, predsEnEspera: 0, specialPendingPts: 0 }
      return {
        ...m,
        puntos: s.puntos,
        predichas: s.predichas,
        exactas: s.exactas,
        parciales: s.parciales,
        maxPosible: s.puntos + s.predsEnEspera * 3 + s.specialPendingPts,
      }
    })
    .sort((a, b) => b.puntos - a.puntos)
}
