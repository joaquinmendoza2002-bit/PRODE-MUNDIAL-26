import { notFound } from 'next/navigation'
import { Trophy, Medal, Award, Crosshair, TrendingDown, Sparkles, Lock } from 'lucide-react'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { SpecialPredictionCard } from '@/components/special-prediction-card'
import { TeamFlag } from '@/components/team-flag'
import { UserAvatar } from '@/components/user-avatar'
import { TEAM_FLAG_CODES, SPECIAL_CATEGORIES, TOURNAMENT_CUTOFF } from '@/lib/constants'

interface Props {
  params: { id: string }
}

const CATEGORY_META: Record<string, { icon: React.ReactNode; color: string }> = {
  CHAMPION:      { icon: <Trophy className="h-5 w-5" />,       color: '#ffd700' },
  RUNNER_UP:     { icon: <Medal className="h-5 w-5" />,        color: '#c0c0c0' },
  THIRD_PLACE:   { icon: <Award className="h-5 w-5" />,        color: '#cd7f32' },
  GOLDEN_BOOT:   { icon: <Crosshair className="h-5 w-5" />,    color: '#00ff87' },
  DISAPPOINTMENT:{ icon: <TrendingDown className="h-5 w-5" />, color: '#f87171' },
  SURPRISE:      { icon: <Sparkles className="h-5 w-5" />,     color: '#a78bfa' },
}

const ALL_TEAMS = Object.keys(TEAM_FLAG_CODES).sort((a, b) => a.localeCompare(b))

export default async function EspecialesPage({ params }: Props) {
  const user = await requireAuth()

  const grupo = await prisma.group.findUnique({
    where: { id: params.id },
    include: { members: { include: { user: true }, orderBy: { joinedAt: 'asc' } } },
  })
  if (!grupo || !grupo.members.find((m) => m.userId === user.id)) notFound()

  const isOpen = new Date() < TOURNAMENT_CUTOFF
  const userIds = grupo.members.map((m) => m.userId)

  const allSpecialPreds = await prisma.specialPrediction.findMany({
    where: { groupId: params.id, userId: { in: userIds } },
  })

  const specialResults = await prisma.specialResult.findMany()
  const resultMap: Record<string, string> = {}
  for (const r of specialResults) resultMap[r.category] = r.value

  const myPreds: Record<string, string> = {}
  for (const p of allSpecialPreds.filter((p) => p.userId === user.id)) {
    myPreds[p.category] = p.value
  }

  const allMembersCompleted = grupo.members.every(
    (m) => allSpecialPreds.filter((p) => p.userId === m.userId).length >= SPECIAL_CATEGORIES.length,
  )
  const shouldReveal = !isOpen || allMembersCompleted

  const myTotal = SPECIAL_CATEGORIES.reduce((sum, cat) => {
    const v = myPreds[cat.id]
    if (!v || !resultMap[cat.id]) return sum
    return sum + (v === resultMap[cat.id] ? cat.points : 0)
  }, 0)
  const anyResult = specialResults.length > 0

  return (
    <>
      {/* Header strip */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/35">
          {isOpen
            ? 'Cerrán el 11 de junio a las 12:00 hs (ART)'
            : 'Cerradas desde el 11 de junio'}
        </p>
        {anyResult && (
          <div className="text-right">
            <span className="font-display text-2xl font-black tabular-nums text-[#00ff87]">
              {myTotal}
            </span>
            <span className="ml-1 text-xs text-white/30">pts</span>
          </div>
        )}
      </div>

      {/* Locked banner */}
      {!isOpen && (
        <div className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-white/40">
          <Lock className="h-4 w-4 flex-shrink-0" />
          Las predicciones especiales están cerradas. Ya no podés modificarlas.
        </div>
      )}

      {/* Category cards */}
      <div className="space-y-3">
        {SPECIAL_CATEGORIES.map((cat, i) => {
          const meta = CATEGORY_META[cat.id]
          const options = cat.type === 'team' ? ALL_TEAMS : []
          return (
            <div key={cat.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <SpecialPredictionCard
                groupId={params.id}
                category={cat.id}
                label={cat.label}
                points={cat.points}
                type={cat.type}
                options={options}
                currentValue={myPreds[cat.id] ?? null}
                isOpen={isOpen}
                result={resultMap[cat.id] ?? null}
                icon={meta.icon}
                accentColor={meta.color}
              />
            </div>
          )
        })}
      </div>

      {/* Group reveal */}
      {shouldReveal && grupo.members.length > 1 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-black uppercase tracking-wide text-white/70">
              Elecciones del grupo
            </h2>
            {isOpen && allMembersCompleted && (
              <span className="rounded-full border border-[#00ff87]/25 bg-[#00ff87]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#00ff87]/70">
                Todos predijeron
              </span>
            )}
          </div>

          <div className="glass overflow-hidden rounded-2xl">
            {SPECIAL_CATEGORIES.map((cat, ci) => {
              const meta = CATEGORY_META[cat.id]
              const predsForCat = allSpecialPreds.filter((p) => p.category === cat.id)
              const official = resultMap[cat.id]
              return (
                <div key={cat.id} className={ci > 0 ? 'border-t border-white/5' : ''}>
                  <div className="flex items-center gap-2 px-4 py-2.5">
                    <span className="opacity-60" style={{ color: meta.color }}>
                      {meta.icon}
                    </span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: meta.color }}
                    >
                      {cat.label}
                    </span>
                    {official && (
                      <span className="ml-auto flex items-center gap-1.5">
                        {cat.type === 'team' && <TeamFlag team={official} size="sm" />}
                        <span className="text-xs font-bold text-white/60">{official}</span>
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5 px-4 pb-3">
                    {grupo.members.map((m) => {
                      const pred = predsForCat.find((p) => p.userId === m.userId)
                      const correct = official && pred?.value === official
                      return (
                        <div key={m.userId} className="flex items-center gap-2.5">
                          <UserAvatar username={m.user.username} size="xs" />
                          <span className="w-20 flex-shrink-0 truncate text-xs text-white/50">
                            {m.user.username}
                          </span>
                          {pred ? (
                            <div className="flex items-center gap-1.5">
                              {cat.type === 'team' && <TeamFlag team={pred.value} size="sm" />}
                              <span
                                className={`text-xs font-semibold ${correct ? 'text-[#00ff87]' : 'text-white/70'}`}
                              >
                                {pred.value}
                              </span>
                              {correct && (
                                <span className="text-[10px] text-[#00ff87]/60">
                                  +{cat.points}pts
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs italic text-white/20">Sin predicción</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!shouldReveal && grupo.members.length > 1 && (
        <p className="text-center text-xs text-white/20">
          Las elecciones de los demás se revelan cuando todos completan sus predicciones o el 11 de junio.
        </p>
      )}
    </>
  )
}
