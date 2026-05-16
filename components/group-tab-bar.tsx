'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart2, Target, Star, TrendingUp } from 'lucide-react'

const TABS = [
  { label: 'Posiciones',    path: '',               icon: BarChart2  },
  { label: 'Predicciones',  path: '/predicciones',  icon: Target     },
  { label: 'Especiales',    path: '/especiales',    icon: Star       },
  { label: 'Probabilidades',path: '/probabilidades',icon: TrendingUp },
]

export function GroupTabBar({ groupId }: { groupId: string }) {
  const pathname = usePathname()

  return (
    <div
      className="sticky top-14 z-40 border-b border-white/8"
      style={{ background: 'rgba(6,13,31,0.92)', backdropFilter: 'blur(16px)' }}
    >
      <div className="container max-w-2xl overflow-x-auto">
        <div className="flex min-w-max">
          {TABS.map((tab) => {
            const href = `/group/${groupId}${tab.path}`
            const isActive =
              tab.path === ''
                ? pathname === `/group/${groupId}`
                : pathname === href || pathname.startsWith(`${href}/`)

            return (
              <Link
                key={tab.path}
                href={href}
                className={`flex flex-shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-sm font-bold transition-all ${
                  isActive
                    ? 'border-[#00ff87] text-[#00ff87]'
                    : 'border-transparent text-white/35 hover:text-white/65'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
