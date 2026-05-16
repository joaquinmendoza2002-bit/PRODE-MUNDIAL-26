import Link from 'next/link'
import { Users, ChevronRight } from 'lucide-react'

interface GroupCardProps {
  id: string
  name: string
  emoji: string
  memberCount: number
  role: string
}

export function GroupCard({ id, name, emoji, memberCount, role }: GroupCardProps) {
  return (
    <Link href={`/group/${id}`}>
      <div className="glass card-hover group relative cursor-pointer overflow-hidden rounded-2xl p-5">
        {/* Neon top border accent */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00ff87]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/5 text-3xl transition-all group-hover:border-[#00ff87]/30 group-hover:bg-[#00ff87]/8 group-hover:shadow-[0_0_16px_rgba(0,255,135,0.15)]">
            {emoji}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="truncate font-bold text-white">{name}</h3>
              {role === 'admin' && (
                <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-400">
                  Admin
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-white/35">
              <Users className="h-3 w-3" />
              {memberCount} {memberCount === 1 ? 'participante' : 'participantes'}
            </div>
          </div>

          <ChevronRight className="h-4 w-4 flex-shrink-0 text-white/20 transition-all group-hover:translate-x-0.5 group-hover:text-[#00ff87]/60" />
        </div>
      </div>
    </Link>
  )
}
