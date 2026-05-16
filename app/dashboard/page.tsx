export const dynamic = 'force-dynamic'

import { Clock, Users } from 'lucide-react'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { Header } from '@/components/header'
import { GroupCard } from '@/components/group-card'
import { CreateGroupDialog } from '@/components/create-group-dialog'
import { UserAvatar } from '@/components/user-avatar'
import { DashboardTabs } from '@/components/dashboard-tabs'
import { Reglamento } from '@/components/reglamento'

export default async function DashboardPage() {
  const user = await requireAuth()

  const memberships = await prisma.userGroup.findMany({
    where: { userId: user.id },
    include: { group: { include: { _count: { select: { members: true } } } } },
    orderBy: { joinedAt: 'desc' },
  })

  const nextMatch = await prisma.match.findFirst({
    where: { matchDate: { gt: new Date() } },
    orderBy: { matchDate: 'asc' },
  })

  function formatNext(date: Date) {
    return new Intl.DateTimeFormat('es-AR', {
      weekday: 'short', day: 'numeric', month: 'short',
      hour: '2-digit', minute: '2-digit',
      timeZone: 'America/Argentina/Buenos_Aires',
    }).format(date)
  }

  const gruposContent = (
    <main className="container max-w-5xl py-8 space-y-8">
      {/* Mundial 2026 banner */}
      <div className="animate-fade-in relative h-44 overflow-hidden rounded-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-center text-center gap-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/40">FIFA World Cup</p>
          <h2 className="font-display text-5xl font-black uppercase leading-none text-white">
            Mundial 2026
          </h2>
          <p className="text-xs uppercase tracking-[0.2em] text-white/35">
            USA · Canadá · México · 11 jun – 19 jul
          </p>
        </div>
      </div>

      {/* Welcome + next match */}
      <div className="animate-fade-in-up grid gap-4 sm:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <UserAvatar username={user.username} size="lg" className="flex-shrink-0" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/30">Bienvenido</p>
              <h2 className="font-display text-2xl font-black text-white">{user.username}</h2>
              <p className="mt-0.5 text-xs text-white/40">
                {memberships.length} {memberships.length === 1 ? 'grupo' : 'grupos'}
              </p>
            </div>
          </div>
        </div>

        {nextMatch && (
          <div className="glass rounded-2xl border border-[#00ff87]/10 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#00ff87]/10">
                <Clock className="h-5 w-5 text-[#00ff87]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#00ff87]/70">
                  Próximo partido
                </p>
                <p className="mt-0.5 font-bold text-white">
                  {nextMatch.homeTeam} vs {nextMatch.awayTeam}
                </p>
                <p className="mt-1 text-xs text-white/40">
                  Grupo {nextMatch.matchGroup} · {formatNext(nextMatch.matchDate)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Groups header */}
      <div className="animate-fade-in-up delay-100 flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl font-black uppercase tracking-wide text-white">
            Mis Grupos
          </h2>
          <p className="mt-1 text-sm text-white/35">
            {memberships.length === 0
              ? 'Todavía no estás en ningún grupo'
              : `${memberships.length} ${memberships.length === 1 ? 'grupo activo' : 'grupos activos'}`}
          </p>
        </div>
        <CreateGroupDialog />
      </div>

      {/* Groups grid */}
      {memberships.length === 0 ? (
        <div className="animate-fade-in-up delay-150 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/8 bg-white/5">
            <Users className="h-8 w-8 text-white/20" />
          </div>
          <h3 className="mb-2 text-xl font-bold text-white">No tenés grupos todavía</h3>
          <p className="mb-8 max-w-xs text-sm text-white/35">
            Creá un grupo nuevo o pedile a un amigo que te comparta su link de invitación.
          </p>
          <CreateGroupDialog />
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {memberships.map(({ group, role }, i) => (
            <div
              key={group.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${150 + i * 70}ms` }}
            >
              <GroupCard
                id={group.id}
                name={group.name}
                emoji={group.emoji}
                memberCount={group._count.members}
                role={role}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  )

  return (
    <div className="min-h-screen bg-app">
      <Header username={user.username} emoji={user.emoji} isAdmin={user.isAdmin} />
      <DashboardTabs
        gruposContent={gruposContent}
        reglamentoContent={<Reglamento />}
      />
    </div>
  )
}
