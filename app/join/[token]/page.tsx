export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { Users, AlertCircle, ChevronRight } from 'lucide-react'
import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { Header } from '@/components/header'
import { JoinGroupForm } from '@/components/join-group-form'
import { UserAvatar } from '@/components/user-avatar'
import Link from 'next/link'

interface JoinPageProps {
  params: { token: string }
}

export default async function JoinPage({ params }: JoinPageProps) {
  const user = await getCurrentUser()

  const grupo = await prisma.group.findUnique({
    where: { token: params.token },
    include: {
      _count: { select: { members: true } },
    },
  })

  if (!grupo) {
    return (
      <div className="min-h-screen bg-app flex items-center justify-center p-4">
        <div className="animate-scale-in max-w-sm space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/8 bg-white/5">
            <AlertCircle className="h-8 w-8 text-white/30" />
          </div>
          <h1 className="font-display text-3xl font-black uppercase text-white">
            Link inválido
          </h1>
          <p className="text-sm text-white/40">
            Este link de invitación no existe o ya no es válido.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-black uppercase tracking-wide text-black transition-all"
            style={{
              background: 'linear-gradient(135deg, #00ff87 0%, #00e57a 100%)',
              boxShadow: '0 0 20px rgba(0,255,135,0.3)',
            }}
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    )
  }

  if (!user) {
    redirect(`/login?next=/join/${params.token}`)
  }

  const isMember = await prisma.userGroup.findUnique({
    where: {
      userId_groupId: {
        userId: user.id,
        groupId: grupo.id,
      },
    },
  })

  return (
    <div className="min-h-screen bg-app">
      <Header username={user.username} emoji={user.emoji} />

      <main className="container flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-sm animate-fade-in-up space-y-6">

          <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            Invitación al grupo
          </p>

          <div className="glass rounded-2xl p-6 text-center space-y-4">
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00ff87]/20 bg-[#00ff87]/8 text-5xl shadow-lg shadow-[#00ff87]/10">
                {grupo.emoji}
              </div>
            </div>
            <div>
              <h1 className="font-display text-3xl font-black uppercase text-white">
                {grupo.name}
              </h1>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-sm text-white/35">
                <Users className="h-4 w-4" />
                {grupo._count.members}{' '}
                {grupo._count.members === 1 ? 'participante' : 'participantes'}
              </div>
            </div>

            {/* Current user pill */}
            <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-4 py-3">
              <UserAvatar username={user.username} size="sm" />
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                  Ingresando como
                </p>
                <p className="font-bold text-white">{user.username}</p>
              </div>
            </div>

            {/* Action */}
            {isMember ? (
              <div className="space-y-3">
                <p className="text-sm text-white/35">Ya sos parte de este grupo.</p>
                <Link
                  href={`/group/${grupo.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black uppercase tracking-wide text-black transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #00ff87 0%, #00e57a 100%)',
                    boxShadow: '0 0 20px rgba(0,255,135,0.3)',
                  }}
                >
                  Ver el grupo
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-white/35">
                  Te invitaron a participar en el Prode Mundial 2026.
                </p>
                <JoinGroupForm token={params.token} isMember={false} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
