export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import { ArrowLeft, Crown, Users } from 'lucide-react'
import Link from 'next/link'
import { requireAuth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { Header } from '@/components/header'
import { GroupTabBar } from '@/components/group-tab-bar'

interface GroupLayoutProps {
  params: { id: string }
  children: React.ReactNode
}

export default async function GroupLayout({ params, children }: GroupLayoutProps) {
  const user = await requireAuth()

  const grupo = await prisma.group.findUnique({
    where: { id: params.id },
    include: {
      members: { include: { user: true }, orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }] },
    },
  })

  if (!grupo) notFound()
  const miMembership = grupo.members.find((m) => m.userId === user.id)
  if (!miMembership) notFound()

  return (
    <div className="min-h-screen bg-app">
      <Header username={user.username} emoji={user.emoji} isAdmin={user.isAdmin} />

      {/* Aerial pitch hero — smaller since tabs follow immediately */}
      <div className="relative overflow-hidden" style={{ minHeight: '170px' }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-black/75" />
        <div
          className="absolute inset-x-0 bottom-0 h-14"
          style={{ background: 'linear-gradient(to top, hsl(223 67% 7%), transparent)' }}
        />

        <div
          className="relative container max-w-2xl flex flex-col justify-between px-4 pt-4"
          style={{ minHeight: '170px' }}
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-white/45 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>

          <div className="mt-auto flex items-end gap-3 pb-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-2xl backdrop-blur-sm shadow-lg">
              {grupo.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-2xl font-black uppercase leading-tight text-white drop-shadow-lg">
                  {grupo.name}
                </h1>
                {miMembership.role === 'admin' && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-400">
                    Admin
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-white/40">
                <Users className="h-3.5 w-3.5" />
                {grupo.members.length}{' '}
                {grupo.members.length === 1 ? 'participante' : 'participantes'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky tab bar */}
      <GroupTabBar groupId={params.id} />

      {/* Page content */}
      <main className="container max-w-2xl py-6 space-y-6">
        {children}
      </main>
    </div>
  )
}
