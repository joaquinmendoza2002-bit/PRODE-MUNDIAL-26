const AVATAR_COLORS = [
  '#6366f1', // indigo
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ef4444', // red
  '#0ea5e9', // sky
  '#8b5cf6', // violet
  '#14b8a6', // teal
  '#f97316', // orange
  '#ec4899', // pink
  '#84cc16', // lime
]

export function getAvatarColor(username: string): string {
  if (!username) return AVATAR_COLORS[0]
  let hash = 0
  for (let i = 0; i < username.length; i++) {
    hash = (hash * 31 + username.charCodeAt(i)) | 0
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

interface UserAvatarProps {
  username: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES: Record<string, string> = {
  xs: 'h-7 w-7 text-xs',
  sm: 'h-9 w-9 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-14 w-14 text-xl',
}

export function UserAvatar({ username, size = 'md', className = '' }: UserAvatarProps) {
  const color = getAvatarColor(username)
  const initial = (username[0] ?? '?').toUpperCase()

  return (
    <div
      className={`flex flex-shrink-0 items-center justify-center rounded-full font-black text-white select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{ background: color }}
      aria-label={username}
    >
      {initial}
    </div>
  )
}
