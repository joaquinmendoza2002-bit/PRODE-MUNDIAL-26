'use client'

import { useState, useTransition } from 'react'
import { toast } from 'sonner'
import { Loader2, Zap } from 'lucide-react'
import { loginAction } from '@/lib/actions'
import { getAvatarColor } from '@/components/user-avatar'

export function LoginForm() {
  const [username, setUsername] = useState('')
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await loginAction(formData)
      if (result?.error) toast.error(result.error)
    })
  }

  const avatarColor = username ? getAvatarColor(username) : 'rgba(255,255,255,0.08)'
  const initial = (username[0] ?? '').toUpperCase()

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Hidden emoji for backward compat with DB */}
      <input type="hidden" name="emoji" value="⭐" />

      {/* Username */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold uppercase tracking-[0.15em] text-white/40">
          Nombre de usuario
        </label>
        <div className="neon-focus rounded-xl border border-white/10 bg-white/5 transition-all">
          <input
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ej: Messi10"
            maxLength={20}
            required
            autoComplete="off"
            className="w-full rounded-xl bg-transparent px-4 py-3 text-base font-semibold text-white placeholder:text-white/20 focus:outline-none"
          />
        </div>
        <p className="text-xs text-white/25">
          Si ya tenés cuenta, ingresá el mismo usuario para volver.
        </p>
      </div>

      {/* Avatar preview */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold uppercase tracking-[0.15em] text-white/40">
          Tu avatar
        </label>
        <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/5 px-4 py-3">
          <div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full font-black text-white text-xl transition-all duration-200"
            style={{ background: avatarColor }}
          >
            {initial}
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              {username || <span className="text-white/30">Tu usuario</span>}
            </p>
            <p className="text-xs text-white/35 mt-0.5">
              Avatar generado a partir de tu nombre
            </p>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="group relative w-full overflow-hidden rounded-xl py-3.5 text-sm font-black uppercase tracking-[0.1em] text-black transition-all disabled:opacity-60"
        style={{
          background: 'linear-gradient(135deg, #00ff87 0%, #00e57a 50%, #00c96b 100%)',
          boxShadow: '0 0 24px rgba(0,255,135,0.35), 0 4px 16px rgba(0,0,0,0.3)',
        }}
      >
        <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />
        <span className="relative flex items-center justify-center gap-2">
          {isPending ? (
            <><Loader2 className="h-4 w-4 animate-spin" />Entrando...</>
          ) : (
            <><Zap className="h-4 w-4" />ENTRAR AL PRODE</>
          )}
        </span>
      </button>
    </form>
  )
}
