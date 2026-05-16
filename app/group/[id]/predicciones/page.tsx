import { notFound } from 'next/navigation'
import { Lock } from 'lucide-react'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { PredictionInput } from '@/components/prediction-input'
import { TeamFlag } from '@/components/team-flag'
import { calcularPuntos } from '@/lib/points'

interface Props {
  params: { id: string }
}

const GROUP_COLORS: Record<string, string> = {
  A: '#00d4ff', B: '#00ff87', C: '#fbbf24', D: '#f87171',
  E: '#a78bfa', F: '#f472b6', G: '#86efac', H: '#fb923c',
  I: '#60a5fa', J: '#34d399', K: '#e879f9', L: '#facc15',
}

function formatFecha(date: Date) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
    timeZone: 'America/Argentina/Buenos_Aires',
  }).format(date)
}

function PuntosTag({ pts }: { pts: number }) {
  if (pts === 3)
    return (
      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-400">
        +3 pts
      </span>
    )
  if (pts === 2)
    return (
      <span className="rounded-full border border-blue-500/30 bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-400">
        +2 pts
      </span>
    )
  if (pts === 1)
    return (
      <span className="rounded-full border border-amber-500/30 bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-400">
        +1 pt
      </span>
    )
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-bold text-white/30">
      +0 pts
    </span>
  )
}

export default async function PrediccionesPage({ params }: Props) {
  const user = await requireAuth()

  const grupo = await prisma.group.findUnique({
    where: { id: params.id },
    include: { members: { where: { userId: user.id } } },
  })
  if (!grupo || grupo.members.length === 0) notFound()

  const partidos = await prisma.match.findMany({
    where: { phase: 'grupos' },
    orderBy: [{ matchGroup: 'asc' }, { matchday: 'asc' }, { matchDate: 'asc' }],
    include: { predictions: { where: { userId: user.id } } },
  })

  const ahora = new Date()

  const porGrupo = partidos.reduce<Record<string, typeof partidos>>((acc, p) => {
    const g = p.matchGroup ?? 'Sin grupo'
    if (!acc[g]) acc[g] = []
    acc[g].push(p)
    return acc
  }, {})

  const grupos = Object.keys(porGrupo).sort()

  if (partidos.length === 0) {
    return (
      <div className="glass rounded-2xl py-16 text-center">
        <p className="text-white/30">No hay partidos cargados todavía.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {grupos.map((nombreGrupo, gi) => {
        const color = GROUP_COLORS[nombreGrupo] ?? '#ffffff'
        return (
          <section
            key={nombreGrupo}
            className="animate-fade-in-up"
            style={{ animationDelay: `${gi * 40}ms` }}
          >
            {/* Group header */}
            <div className="mb-3 flex items-center gap-3">
              <div
                className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black"
                style={{ background: `${color}22`, border: `1.5px solid ${color}50`, color }}
              >
                {nombreGrupo}
              </div>
              <h2
                className="font-display text-sm font-bold uppercase tracking-widest"
                style={{ color }}
              >
                Grupo {nombreGrupo}
              </h2>
              <div className="h-px flex-1" style={{ background: `${color}20` }} />
            </div>

            <div className="space-y-3">
              {porGrupo[nombreGrupo].map((partido) => {
                const pred = partido.predictions[0] ?? null
                const empezado = ahora >= partido.matchDate
                const tieneResultado =
                  partido.homeGoals !== null && partido.awayGoals !== null
                const pts =
                  pred && tieneResultado
                    ? calcularPuntos(
                        pred.homeGoals,
                        pred.awayGoals,
                        partido.homeGoals!,
                        partido.awayGoals!,
                      )
                    : null

                return (
                  <div
                    key={partido.id}
                    className="overflow-hidden rounded-2xl"
                    style={{
                      background:
                        'repeating-linear-gradient(to bottom, rgba(5,20,5,0.92) 0px, rgba(5,20,5,0.92) 13px, rgba(9,27,9,0.92) 13px, rgba(9,27,9,0.92) 26px)',
                      border: '1px solid rgba(0,50,0,0.35)',
                      borderTop: `2px solid ${color}70`,
                    }}
                  >
                    {/* Card header */}
                    <div className="flex items-center justify-between px-4 pt-3 pb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase"
                          style={{ color, background: `${color}18`, border: `1px solid ${color}35` }}
                        >
                          J{partido.matchday}
                        </span>
                        <span className="text-xs text-white/25">
                          {formatFecha(partido.matchDate)}
                        </span>
                      </div>
                      {empezado ? (
                        <span className="flex items-center gap-1.5 text-[11px] font-bold text-red-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                          Cerrado
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#00ff87]">
                          <span className="animate-live h-1.5 w-1.5 rounded-full bg-[#00ff87]" />
                          Abierto
                        </span>
                      )}
                    </div>

                    {/* Teams */}
                    <div className="flex items-center gap-3 px-4 py-4">
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <TeamFlag team={partido.homeTeam} size="lg" />
                        <span className="text-center text-xs font-bold leading-tight text-white/80">
                          {partido.homeTeam}
                        </span>
                      </div>

                      <div className="flex flex-shrink-0 flex-col items-center px-2">
                        {tieneResultado ? (
                          <span className="font-score text-3xl font-black tabular-nums text-white">
                            {partido.homeGoals}
                            <span className="mx-1 text-white/25">–</span>
                            {partido.awayGoals}
                          </span>
                        ) : (
                          <span className="font-display text-base font-black uppercase tracking-widest text-white/15">
                            vs
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col items-center gap-2">
                        <TeamFlag team={partido.awayTeam} size="lg" />
                        <span className="text-center text-xs font-bold leading-tight text-white/80">
                          {partido.awayTeam}
                        </span>
                      </div>
                    </div>

                    {/* Prediction footer */}
                    <div className="border-t border-white/5 px-4 py-3">
                      {empezado ? (
                        <div className="flex items-center justify-center gap-3">
                          {pred ? (
                            <>
                              <span className="text-xs text-white/30">Tu predicción:</span>
                              <span className="font-score text-base font-black tabular-nums text-white/60">
                                {pred.homeGoals}
                                <span className="mx-0.5 text-white/20">–</span>
                                {pred.awayGoals}
                              </span>
                              {pts !== null && <PuntosTag pts={pts} />}
                            </>
                          ) : (
                            <div className="flex items-center gap-1.5 text-white/25">
                              <Lock className="h-3 w-3" />
                              <span className="text-xs italic">Sin predicción</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/25">
                            Tu predicción
                          </p>
                          <PredictionInput
                            matchId={partido.id}
                            initialHome={pred?.homeGoals}
                            initialAway={pred?.awayGoals}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
