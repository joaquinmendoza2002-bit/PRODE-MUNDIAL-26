import { TEAM_FLAG_CODES } from '@/lib/constants'

interface TeamFlagProps {
  team: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const heightClass = {
  sm: 'h-5',
  md: 'h-8',
  lg: 'h-14',
}

export function TeamFlag({ team, size = 'md', className = '' }: TeamFlagProps) {
  const code = TEAM_FLAG_CODES[team]

  if (!code) {
    return (
      <div
        className={`${heightClass[size]} rounded bg-white/10 border border-white/10 ${className}`}
        style={{ aspectRatio: '3/2' }}
        aria-label={team}
      />
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      alt={`Bandera de ${team}`}
      className={`${heightClass[size]} w-auto rounded shadow-sm ${className}`}
    />
  )
}
