import { Link2, BarChart2, Crown } from 'lucide-react'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { CopyLinkButton } from '@/components/copy-link-button'
import { UserAvatar } from '@/components/user-avatar'
import { calcularRanking } from '@/lib/ranking'

interface GroupPageProps {
  params: { id: string }
}

const POS_COLORS: Record<number, string> = {
  1: '#ffd700',
  2: '#c0c0c0',
  3: '#cd7f32',
}

export default async function GroupPage({ params }: GroupPageProps) {
  const user = await requireAuth()

  const grupo = await prisma.group.findUnique({
    where: { id: params.id },
    include: {
      members: { include: { user: true }, orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }] },
    },
  })
  if (!grupo) return null

  const ranking = await calcularRanking(params.id)
  const maxPuntos = ranking[0]?.puntos ?? 0
  const inviteUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/join/${grupo.token}`

  return (
    <>
      {/* Ranking */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <BarChart2 className="h-5 w-5 text-[#00ff87]/60" />
          <h2 className="font-display text-xl font-black uppercase tracking-wide text-white/80">
            Posiciones
          </h2>
        </div>

        {ranking.length === 0 ? (
          <div className="glass rounded-2xl p-6 text-center text-sm text-white/30">
            Todavía no hay puntos cargados.
          </div>
        ) : (
          <div className="glass rounded-2xl overflow-hidden">
            {ranking.map((m, i) => {
              const pos = i + 1
              const pct = maxPuntos > 0 ? (m.puntos / maxPuntos) * 100 : 0
              const color = POS_COLORS[pos]
              return (
                <div
                  key={m.user.id}
                  className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
                >
                  <span
                    className="w-6 flex-shrink-0 text-center text-sm font-black tabular-nums"
                    style={{ color: color ?? 'rgba(255,255,255,0.2)' }}
                  >
                    {pos}
                  </span>
                  <UserAvatar username={m.user.username} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-white/85">
                        {m.user.username}
                      </span>
                      {m.user.id === user.id && (
                        <span className="flex-shrink-0 rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] text-white/40">
                          Vos
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px]">
                      <span className="text-white/30">{m.predichas} pred.</span>
                      <span className="text-[#00ff87]/60">✓ {m.exactas}</span>
                      <span className="text-amber-400/60">~ {m.parciales}</span>
                    </div>
                    <div className="mt-1.5 h-0.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#00ff87]/60 to-[#00d4ff]/60"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span
                      className="font-display text-lg font-black tabular-nums"
                      style={{ color: color ?? 'rgba(255,255,255,0.7)' }}
                    >
                      {m.puntos}
                    </span>
                    <span className="ml-1 text-[10px] text-white/25">pts</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Invite link */}
      <div className="glass rounded-2xl p-5">
        <div className="mb-3 flex items-center gap-2">
          <Link2 className="h-4 w-4 text-[#00ff87]/60" />
          <span className="text-xs font-bold uppercase tracking-widest text-white/40">
            Link de invitación
          </span>
        </div>
        <div className="flex items-center gap-2">
          <code className="flex-1 truncate rounded-xl border border-white/8 bg-white/5 px-3 py-2 font-mono text-xs text-white/40">
            {inviteUrl}
          </code>
          <CopyLinkButton url={inviteUrl} />
        </div>
      </div>

      {/* Members list */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="border-b border-white/5 px-5 py-4">
          <span className="font-display text-sm font-black uppercase tracking-wider text-white/50">
            Participantes
          </span>
        </div>
        {grupo.members.map(({ user: miembro, role, joinedAt }) => (
          <div
            key={miembro.id}
            className="flex items-center gap-3 border-b border-white/5 px-5 py-3 last:border-0"
          >
            <UserAvatar username={miembro.username} size="md" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-white/90">{miembro.username}</span>
                {miembro.id === user.id && (
                  <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] text-white/40">
                    Vos
                  </span>
                )}
                {role === 'admin' && (
                  <span className="flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold uppercase text-amber-400">
                    <Crown className="h-2.5 w-2.5" />Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-white/25">
                {new Date(joinedAt).toLocaleDateString('es-AR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
