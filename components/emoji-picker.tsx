'use client'

import { cn } from '@/lib/utils'

interface EmojiPickerProps {
  emojis: string[]
  selected: string
  onSelect: (emoji: string) => void
  name?: string
}

export function EmojiPicker({ emojis, selected, onSelect, name }: EmojiPickerProps) {
  return (
    <div className="grid grid-cols-10 gap-1.5">
      {emojis.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onSelect(emoji)}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all hover:scale-110',
            selected === emoji
              ? 'bg-primary/10 ring-2 ring-primary scale-110'
              : 'hover:bg-muted'
          )}
          title={emoji}
        >
          {emoji}
        </button>
      ))}
      {name && <input type="hidden" name={name} value={selected} />}
    </div>
  )
}
