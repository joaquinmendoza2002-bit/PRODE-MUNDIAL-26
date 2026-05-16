export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle2, Circle, Shield, Trophy, Medal, Award, Crosshair, TrendingDown, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { Header } from '@/components/header'
import { ResultInput } from '@/components/result-input'
import { SpecialResultInput } from '@/components/special-result-input'
import { TeamFlag } from '@/components/team-flag'
import { TEAM_FLAG_CODES, SPECIAL_CATEGORIES } from '@/lib/constants'

const GROUP_COLORS: Record<string, string> = {
  A: '#00d4ff',
  B: '#00ff87',
  C: '#fbbf24',
  D: '#f87171',
  E: '#a78bfa',
  F: '#f472b6',
  G: '#86efac',
  H: '#fb923c',
  I: '#60a5fa',
  J: '#34d399',
  K: '#e879f9',
  L: '#facc15',
}

function formatFecha(date: Date) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Argentina/Buenos_Aires',
  }).format(date)
}

export default async function AdminPage() {
  const user = await requireAuth()
  if (!user.isAdmin) notFound()

  const specialResults = await prisma.specialResult.findMany()
  const specialResultMap: Record<string, string> = {}
  for (const r of specialResults) specialResultMap[r.category] = r.value

  const ALL_TEAMS = Object.keys(TEAM_FLAG_CODES).sort((a, b) => a.localeCompare(b))

  const SPECIAL_CATEGORY_META: Record<string, { icon: React.ReactNode; color: string }> = {
    CHAMPION:      { icon: <Trophy className="h-4 w-4" />,      color: '#ffd700' },
    RUNNER_UP:     { icon: <Medal className="h-4 w-4" />,       color: '#c0c0c0' },
    THIRD_PLACE:   { icon: <Award className="h-4 w-4" />,       color: '#cd7f32' },
    GOLDEN_BOOT:   { icon: <Crosshair className="h-4 w-4" />,   color: '#00ff87' },
    DISAPPOINTMENT:{ icon: <TrendingDown className="h-4 w-4" />,color: '#f87171' },
    SURPRISE:      { icon: <Sparkles className="h-4 w-4" />,    color: '#a78bfa' },
  }

  const partidos = await prisma.match.findMany({
    orderBy: [{ matchGroup: 'asc' }, { matchday: 'asc' }, { matchDate: 'asc' }],
    include: {
      _count: { select: { predictions: true } },
    },
  })

  const ahora = new Date()

  const porGrupo = partidos.reduce<Record<string, typeof partidos>>((acc, p) => {
    const g = p.matchGroup ?? p.phase
    if (!acc[g]) acc[g] = []
    acc[g].push(p)
    return acc
  }, {})

  const grupos = Object.keys(porGrupo).sort()

  const totalPartidos = partidos.length
  const conResultado = partidos.filter((p) => p.homeGoals !== null).length
  const pct = totalPartidos > 0 ? (conResultado / totalPartidos) * 100 : 0

  return (
    <div className="min-h-screen bg-app">
      <Header username={user.username} emoji={user.emoji} isAdmin={user.isAdmin} />

      <main className="container max-w-4xl py-8 space-y-6">

        <Link
          href="/dashboard"
          className="animate-fade-in-up inline-flex items-center gap-1.5 text-sm text-white/35 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al dashboard
        </Link>

        {/* Admin hero */}
        <div className="animate-fade-in-up delay-75 glass rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10">
              <Shield className="h-7 w-7 text-amber-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-3xl font-black uppercase tracking-tight text-white">
                  Panel Admin
                </h1>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-400">
                  Admin
                </span>
              </div>
              <p className="mt-0.5 text-sm text-white/35">Cargar resultados del Mundial 2026</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00ff87] to-[#00d4ff] transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="flex-shrink-0 text-sm">
              <span className="font-black text-[#00ff87]">{conResultado}</span>
              <span className="text-white/30"> / {totalPartidos} resultados</span>
            </span>
          </div>
        </div>

        {/* Special results */}
        <div className="animate-fade-in-up delay-100 glass rounded-2xl overflow-hidden">
          <div className="border-b border-white/5 px-5 py-4">
            <span className="font-display text-sm font-black uppercase tracking-wider text-amber-400/70">
              Resultados especiales
            </span>
            <p className="mt-0.5 text-xs text-white/25">
              Campeón, subcampeón, tercer puesto, goleador, decepción y sorpresa del torneo
            </p>
          </div>
          <div className="divide-y divide-white/5">
            {SPECIAL_CATEGORIES.map((cat) => {
              const meta = SPECIAL_CATEGORY_META[cat.id]
              const options = cat.type === 'team' ? ALL_TEAMS : []
              return (
                <div key={cat.id} className="flex flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center">
                  <div className="flex flex-shrink-0 items-center gap-2 sm:w-52">
                    <span style={{ color: meta.color }}>{meta.icon}</span>
                    <span className="text-sm font-semibold text-white/70">{cat.label}</span>
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[9px] font-black"
                      style={{ background: `${meta.color}15`, color: meta.color }}
                    >
                      +{cat.points}
                    </span>
                  </div>
                  <div className="flex-1">
                    <SpecialResultInput
                      category={cat.id}
                      type={cat.type}
                      options={options}
                      currentValue={specialResultMap[cat.id] ?? null}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Groups */}
        <div className="space-y-8">
          {grupos.map((nombreGrupo, gi) => {
            const color = GROUP_COLORS[nombreGrupo] ?? '#ffffff'
            return (
              <section
                key={nombreGrupo}
                className="animate-fade-in-up"
                style={{ animationDelay: `${100 + gi * 35}ms` }}
              >
                {/* Group header */}
                <div className="mb-3 flex items-center gap-3">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black"
                    style={{
                      background: `${color}22`,
                      border: `1.5px solid ${color}50`,
                      color,
                    }}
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

                <div className="space-y-2">
                  {porGrupo[nombreGrupo].map((partido) => {
                    const empezado = ahora >= partido.matchDate
                    const tieneResultado = partido.homeGoals !== null

                    return (
                      <div
                        key={partido.id}
                        className="glass overflow-hidden rounded-xl"
                        style={
                          tieneResultado
                            ? { borderLeft: `3px solid ${color}50` }
                            : {}
                        }
                      >
                        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                          {/* Status + date */}
                          <div className="flex flex-shrink-0 flex-col items-center gap-1 sm:w-24">
                            {tieneResultado ? (
                              <CheckCircle2 className="h-5 w-5 text-[#00ff87]" />
                            ) : (
                              <Circle className="h-5 w-5 text-white/15" />
                            )}
                            <p
                              className="text-[10px] font-bold uppercase"
                              style={{ color: tieneResultado ? color : undefined }}
                            >
                              J{partido.matchday}
                            </p>
                            <p className="text-center text-[11px] text-white/30">
                              {formatFecha(partido.matchDate)}
                            </p>
                            <p className="text-[11px] text-white/20">
                              {partido._count.predictions} pred.
                            </p>
                          </div>

                          {/* Teams */}
                          <div className="flex flex-1 items-center gap-2">
                            <div className="flex flex-1 items-center justify-end gap-2">
                              <span className="text-right text-sm font-bold text-white/80">
                                {partido.homeTeam}
                              </span>
                              <TeamFlag team={partido.homeTeam} size="sm" className="flex-shrink-0" />
                            </div>
                            <span className="flex-shrink-0 text-xs font-black text-white/20">vs</span>
                            <div className="flex flex-1 items-center justify-start gap-2">
                              <TeamFlag team={partido.awayTeam} size="sm" className="flex-shrink-0" />
                              <span className="text-sm font-bold text-white/80">
                                {partido.awayTeam}
                              </span>
                            </div>
                          </div>

                          {/* Result input */}
                          <div className="flex-shrink-0">
                            {empezado ? (
                              <ResultInput
                                matchId={partido.id}
                                initialHome={partido.homeGoals}
                                initialAway={partido.awayGoals}
                              />
                            ) : (
                              <span className="text-xs italic text-white/20">Aún no empezó</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      </main>
    </div>
  )
}
