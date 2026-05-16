'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { guardarPrediccion } from '@/lib/actions'
import { Check, Loader2 } from 'lucide-react'

interface PredictionInputProps {
  matchId: string
  initialHome?: number
  initialAway?: number
}

export function PredictionInput({ matchId, initialHome, initialAway }: PredictionInputProps) {
  const [home, setHome] = useState(initialHome?.toString() ?? '')
  const [away, setAway] = useState(initialAway?.toString() ?? '')
  const [isPending, startTransition] = useTransition()
  const [saved, setSaved] = useState(initialHome !== undefined)
  const [error, setError] = useState('')
  const router = useRouter()

  function handleChange(setter: (v: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value)
      setSaved(false)
      setError('')
    }
  }

  function handleSave() {
    const h = parseInt(home)
    const a = parseInt(away)
    if (isNaN(h) || isNaN(a) || h < 0 || a < 0) {
      setError('Marcador inválido')
      return
    }
    startTransition(async () => {
      const result = await guardarPrediccion(matchId, h, a)
      if (result?.error) {
        setError(result.error)
      } else {
        setSaved(true)
        router.refresh()
      }
    })
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={0}
          max={99}
          value={home}
          onChange={handleChange(setHome)}
          className="score-input"
          placeholder="0"
          disabled={isPending}
        />
        <span className="text-xl font-black text-white/20">–</span>
        <input
          type="number"
          min={0}
          max={99}
          value={away}
          onChange={handleChange(setAway)}
          className="score-input"
          placeholder="0"
          disabled={isPending}
        />
        <button
          onClick={handleSave}
          disabled={isPending || home === '' || away === ''}
          className={`flex h-11 min-w-[88px] items-center justify-center gap-1.5 rounded-xl text-sm font-black uppercase tracking-wide transition-all disabled:opacity-40 ${
            saved
              ? 'border border-[#00ff87]/40 bg-[#00ff87]/12 text-[#00ff87]'
              : 'bg-[#00ff87] text-black hover:bg-[#00e57a]'
          }`}
          style={
            !saved
              ? { boxShadow: '0 0 18px rgba(0,255,135,0.35)' }
              : {}
          }
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <>
              <Check className="h-3.5 w-3.5" />
              ¡Listo!
            </>
          ) : (
            'Guardar'
          )}
        </button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
