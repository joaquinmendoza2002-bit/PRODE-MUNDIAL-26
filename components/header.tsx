import Link from 'next/link'
import { LogOut, ShieldCheck, Zap } from 'lucide-react'
import { logoutAction } from '@/lib/actions'
import { UserAvatar } from '@/components/user-avatar'

interface HeaderProps {
  username: string
  emoji?: string
  isAdmin?: boolean
}

export function Header({ username, isAdmin }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      {/* Gradient border at bottom */}
      <div
        className="absolute inset-0 border-b border-white/5 backdrop-blur-2xl"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=50') center/cover no-repeat",
        }}
      />
      {/* Neon green top line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00ff87]/60 to-transparent" />

      <div className="relative container flex h-14 items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="group flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00ff87] to-[#00c96b] shadow-lg transition-all group-hover:shadow-[0_0_16px_rgba(0,255,135,0.5)]">
            <Zap className="h-4 w-4 fill-current text-black" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[11px] font-black uppercase tracking-[0.2em] text-white/70">
              Prode
            </span>
            <span className="font-display text-sm font-black uppercase tracking-widest text-white">
              Mundial <span className="text-[#00ff87]">2026</span>
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1.5">
          {isAdmin && (
            <Link href="/admin">
              <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-amber-400 transition-all hover:bg-amber-400/10">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            </Link>
          )}

          <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/5 pl-1.5 pr-3 py-1">
            <UserAvatar username={username} size="xs" />
            <span className="text-sm font-semibold text-white/90">{username}</span>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              title="Cerrar sesión"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-all hover:bg-white/8 hover:text-white/80"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </header>
  )
}
