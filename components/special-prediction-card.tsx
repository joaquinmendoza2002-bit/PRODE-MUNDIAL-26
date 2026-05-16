'use client'

import { useState, useTransition } from 'react'
import { Check, Lock, Search, X } from 'lucide-react'
import { TeamFlag } from '@/components/team-flag'
import { guardarPrediccionEspecial } from '@/lib/actions'

interface SpecialPredictionCardProps {
  groupId: string
  category: string
  label: string
  points: number
  type: 'team' | 'text'
  options: string[]
  currentValue: string | null
  isOpen: boolean
  result: string | null
  icon: React.ReactNode
  accentColor: string
}

export function SpecialPredictionCard({
  groupId,
  category,
  label,
  points,
  type,
  options,
  currentValue,
  isOpen,
  result,
  icon,
  accentColor,
}: SpecialPredictionCardProps) {
  const [selected, setSelected] = useState(currentValue)
  const [editing, setEditing] = useState(false)
  const [search, setSearch] = useState('')
  const [textValue, setTextValue] = useState(currentValue ?? '')
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle')

  const filtered = options.filter((o) =>
    o.toLowerCase().includes(search.toLowerCase()),
  )

  const isCorrect = result !== null && selected === result
  const isWrong = result !== null && selected !== null && selected !== result

  function save(value: string) {
    setStatus('idle')
    startTransition(async () => {
      const fd = new FormData()
      fd.append('groupId', groupId)
      fd.append('category', category)
      fd.append('value', value)
      const res = await guardarPrediccionEspecial(fd)
      setStatus(res?.success ? 'saved' : 'error')
    })
  }

  function handleSelectTeam(value: string) {
    setSelected(value)
    setEditing(false)
    setSearch('')
    save(value)
  }

  function handleSaveText() {
    const v = textValue.trim()
    if (!v) return
    setSelected(v)
    setEditing(false)
    save(v)
  }

  function openEdit() {
    if (type === 'text') setTextValue(selected ?? '')
    setEditing(true)
  }

  return (
    <div
      className="overflow-hidden rounded-2xl transition-all"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${accentColor}22`,
        borderTop: `2px solid ${accentColor}70`,
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Header row */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
          style={{ background: `${accentColor}18`, border: `1px solid ${accentColor}30` }}
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>
        <p className="flex-1 text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
          {label}
        </p>
        <span
          className="flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black"
          style={{ background: `${accentColor}15`, color: accentColor, border: `1px solid ${accentColor}30` }}
        >
          +{points} pts
        </span>
      </div>

      {/* Current selection */}
      <div className="border-t border-white/5 px-4 py-3">
        {selected ? (
          <div className="flex items-center gap-3">
            {type === 'team' && <TeamFlag team={selected} size="sm" className="flex-shrink-0" />}
            <span className="min-w-0 flex-1 truncate font-bold text-white/90">{selected}</span>

            {result !== null ? (
              isCorrect ? (
                <span className="flex flex-shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-400">
                  <Check className="h-3 w-3" /> +{points}
                </span>
              ) : (
                <span className="flex-shrink-0 rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-xs font-bold text-red-400">
                  Incorrecto
                </span>
              )
            ) : status === 'saved' ? (
              <span className="flex flex-shrink-0 items-center gap-1 text-xs text-[#00ff87]/60">
                <Check className="h-3 w-3" /> Guardado
              </span>
            ) : null}

            {isOpen && result === null && (
              <button
                onClick={openEdit}
                className="flex-shrink-0 rounded-lg border border-white/10 px-2.5 py-1 text-xs font-bold text-white/40 transition-all hover:border-white/20 hover:text-white/70"
              >
                {editing ? 'Cerrar' : 'Cambiar'}
              </button>
            )}
          </div>
        ) : isOpen ? (
          <button
            onClick={openEdit}
            className="w-full rounded-xl border border-dashed py-3 text-sm font-bold transition-all hover:opacity-80"
            style={{ borderColor: `${accentColor}50`, color: `${accentColor}90` }}
          >
            Elegí tu predicción →
          </button>
        ) : (
          <div className="flex items-center gap-2 text-sm text-white/25">
            <Lock className="h-3.5 w-3.5" />
            Sin predicción
          </div>
        )}
      </div>

      {/* Text input picker (Golden Boot) */}
      {editing && isOpen && type === 'text' && (
        <div className="border-t border-white/5 px-4 pb-4">
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              placeholder="Ej: Kylian Mbappé"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSaveText() }}
              autoFocus
              maxLength={60}
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-white/25"
            />
            <button
              onClick={handleSaveText}
              disabled={!textValue.trim() || isPending}
              className="flex-shrink-0 rounded-xl px-4 py-2 text-sm font-black text-black transition-all disabled:opacity-40"
              style={{ background: textValue.trim() ? accentColor : '#ffffff30' }}
            >
              {isPending ? '…' : 'Guardar'}
            </button>
          </div>
          <button
            onClick={() => { setEditing(false); setTextValue(selected ?? '') }}
            className="mt-2 w-full py-1 text-xs text-white/25 transition-colors hover:text-white/40"
          >
            Cancelar
          </button>
        </div>
      )}

      {/* Searchable team picker */}
      {editing && isOpen && type === 'team' && (
        <div className="border-t border-white/5 px-4 pb-4">
          <div className="relative mb-2 mt-3">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/25" />
            <input
              type="text"
              placeholder="Buscar selección..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-8 pr-3 text-sm text-white placeholder-white/25 outline-none focus:border-white/25"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="max-h-52 overflow-y-auto rounded-xl border border-white/8 bg-black/30">
            {filtered.length === 0 ? (
              <p className="py-5 text-center text-xs text-white/25">Sin resultados</p>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelectTeam(opt)}
                  disabled={isPending}
                  className="flex w-full items-center gap-3 border-b border-white/5 px-3 py-2.5 text-left text-sm transition-colors last:border-0 hover:bg-white/5 disabled:opacity-50"
                >
                  <TeamFlag team={opt} size="sm" className="flex-shrink-0" />
                  <span className="flex-1 text-white/80">{opt}</span>
                  {selected === opt && <Check className="h-3.5 w-3.5 flex-shrink-0 text-[#00ff87]" />}
                </button>
              ))
            )}
          </div>
          <button
            onClick={() => { setEditing(false); setSearch('') }}
            className="mt-2 w-full py-1.5 text-xs text-white/25 transition-colors hover:text-white/40"
          >
            Cancelar
          </button>
        </div>
      )}

      {/* Official result strip */}
      {result !== null && (
        <div className="border-t border-white/5 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/25">
              Resultado oficial:
            </span>
            {type === 'team' && <TeamFlag team={result} size="sm" />}
            <span className="text-sm font-bold" style={{ color: accentColor }}>
              {result}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
