import { TrendingUp } from 'lucide-react'
import { UserAvatar } from '@/components/user-avatar'
import { calcularRanking } from '@/lib/ranking'

interface Props {
  params: { id: string }
}

export default async function ProbabilidadesPage({ params }: Props) {
  const ranking = await calcularRanking(params.id)

  if (ranking.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-sm text-white/30">
        Todavía no hay datos para calcular proyecciones.
      </div>
    )
  }

  const proyeccion = [...ranking].sort((a, b) => b.maxPosible - a.maxPosible)
  const totalMaxPosible = proyeccion.reduce((sum, m) => sum + m.maxPosible, 0)
  const liderPuntos = ranking[0]?.puntos ?? 0

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-[#00d4ff]/60" />
        <h2 className="font-display text-xl font-black uppercase tracking-wide text-white/80">
          Proyección final
        </h2>
      </div>
      <p className="text-xs text-white/25">
        Máximo alcanzable (puntos actuales + predicciones pendientes × 3 + especiales pendientes)
        sobre el total del grupo.
      </p>

      <div className="glass rounded-2xl overflow-hidden">
        {proyeccion.map((m, i) => {
          const chances =
            ranking.length === 1
              ? 100
              : totalMaxPosible > 0
              ? (m.maxPosible / totalMaxPosible) * 100
              : 0
          const puedeGanar = m.maxPosible >= liderPuntos

          return (
            <div
              key={m.user.id}
              className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
            >
              <span className="w-6 flex-shrink-0 text-center text-xs font-bold text-white/20">
                {i + 1}
              </span>
              <UserAvatar username={m.user.username} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-white/80">
                    {m.user.username}
                  </span>
                  <span className="flex-shrink-0 text-xs text-white/30">
                    {m.puntos} <span className="text-white/15">→</span>{' '}
                    <span className="font-bold text-white/55">{m.maxPosible}</span> pts
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${chances}%`,
                      background: puedeGanar
                        ? 'linear-gradient(90deg, #00ff87 0%, #00d4ff 100%)'
                        : 'rgba(255,255,255,0.12)',
                    }}
                  />
                </div>
              </div>
              <div className="w-12 flex-shrink-0 text-right">
                <span
                  className="text-sm font-black tabular-nums"
                  style={{ color: puedeGanar ? '#00ff87' : 'rgba(255,255,255,0.2)' }}
                >
                  {chances.toFixed(0)}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
