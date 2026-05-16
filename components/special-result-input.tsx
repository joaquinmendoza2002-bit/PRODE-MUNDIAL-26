'use client'

import { useState, useTransition } from 'react'
import { Check } from 'lucide-react'
import { cargarResultadoEspecial } from '@/lib/actions'

interface SpecialResultInputProps {
  category: string
  type: 'team' | 'text'
  options: string[]
  currentValue: string | null
}

export function SpecialResultInput({ category, type, options, currentValue }: SpecialResultInputProps) {
  const [value, setValue] = useState(currentValue ?? '')
  const [isPending, startTransition] = useTransition()
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(false)
    startTransition(async () => {
      const fd = new FormData()
      fd.append('category', category)
      fd.append('value', value)
      const res = await cargarResultadoEspecial(fd)
      if (res?.success) setSaved(true)
    })
  }

  return (
    <div className="flex items-center gap-2">
      {type === 'text' ? (
        <input
          type="text"
          placeholder="Ej: Kylian Mbappé"
          value={value}
          onChange={(e) => { setValue(e.target.value); setSaved(false) }}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSave() }}
          maxLength={60}
          className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80 placeholder-white/25 outline-none focus:border-amber-500/40"
        />
      ) : (
        <select
          value={value}
          onChange={(e) => { setValue(e.target.value); setSaved(false) }}
          className="flex-1 rounded-lg border border-white/10 bg-[#060d1f] px-3 py-1.5 text-sm text-white/80 outline-none focus:border-amber-500/40"
        >
          <option value="">— Sin resultado —</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}
      <button
        onClick={handleSave}
        disabled={isPending}
        className="flex flex-shrink-0 items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-400 transition-all hover:bg-amber-500/20 disabled:opacity-50"
      >
        {saved ? (
          <>
            <Check className="h-3.5 w-3.5" /> Guardado
          </>
        ) : (
          'Guardar'
        )}
      </button>
    </div>
  )
}
