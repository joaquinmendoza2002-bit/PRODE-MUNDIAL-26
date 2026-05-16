export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { Trophy } from 'lucide-react'
import { getCurrentUser } from '@/lib/auth'
import { LoginForm } from '@/components/login-form'

export default async function LoginPage() {
  const user = await getCurrentUser()
  if (user) redirect('/dashboard')

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4">
      {/* Stadium background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1920&q=80') center/cover no-repeat",
        }}
      />

      {/* Stadium light cones */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-[15%] h-[600px] w-72 origin-top rotate-[-15deg] bg-gradient-to-b from-[#00ff87]/8 via-[#00ff87]/3 to-transparent blur-2xl" />
        <div className="absolute -top-20 right-[15%] h-[600px] w-72 origin-top rotate-[15deg] bg-gradient-to-b from-[#00d4ff]/8 via-[#00d4ff]/3 to-transparent blur-2xl" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#00ff87]/5 to-transparent blur-3xl" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-sm space-y-8">

        {/* Trophy + Branding */}
        <div className="animate-fade-in-up flex flex-col items-center gap-4 text-center">
          <div className="relative">
            <div className="absolute inset-0 scale-150 rounded-full bg-[#00ff87]/15 blur-2xl" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#00ff87]/20 bg-gradient-to-br from-[#00ff87]/15 to-transparent animate-trophy">
              <Trophy
                className="h-12 w-12 text-[#00ff87]"
                style={{ filter: 'drop-shadow(0 0 14px rgba(0,255,135,0.5))' }}
              />
            </div>
          </div>

          <div>
            <h1 className="font-display text-6xl font-black uppercase leading-none tracking-tight text-white">
              PRODE
            </h1>
            <div className="mt-1 flex items-center justify-center gap-2">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00ff87]/50" />
              <span className="font-display text-2xl font-black tracking-[0.2em] text-[#00ff87]">
                MUNDIAL 2026
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00ff87]/50" />
            </div>
          </div>

          <p className="text-xs font-medium tracking-widest text-white/30 uppercase">
            🇺🇸 USA · 🇨🇦 Canadá · 🇲🇽 México
          </p>
        </div>

        {/* Login card */}
        <div className="animate-fade-in-up delay-150 glass rounded-2xl p-6 shadow-2xl">
          <LoginForm />
        </div>

        <p className="animate-fade-in delay-300 text-center text-[11px] uppercase tracking-[0.15em] text-white/20">
          FIFA World Cup · Junio – Julio 2026
        </p>
      </div>
    </div>
  )
}
