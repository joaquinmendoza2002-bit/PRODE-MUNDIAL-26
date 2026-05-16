'use client'

import { useTransition } from 'react'
import { Loader2, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { unirseGrupoAction } from '@/lib/actions'

interface JoinGroupFormProps {
  token: string
  isMember: boolean
}

export function JoinGroupForm({ token, isMember }: JoinGroupFormProps) {
  const [isPending, startTransition] = useTransition()

  async function handleJoin() {
    startTransition(async () => {
      const result = await unirseGrupoAction(token)
      if (result?.error) {
        toast.error(result.error)
      }
    })
  }

  if (isMember) {
    return (
      <button
        disabled
        className="w-full rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-bold text-white/40 disabled:cursor-not-allowed"
      >
        Ya sos miembro de este grupo
      </button>
    )
  }

  return (
    <button
      onClick={handleJoin}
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
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Uniéndose...
          </>
        ) : (
          <>
            <UserPlus className="h-4 w-4" />
            ¡Unirse al grupo!
          </>
        )}
      </span>
    </button>
  )
}
