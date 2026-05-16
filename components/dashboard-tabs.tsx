'use client'

import { useState } from 'react'
import { Users, BookOpen } from 'lucide-react'

interface DashboardTabsProps {
  gruposContent: React.ReactNode
  reglamentoContent: React.ReactNode
}

const TABS = [
  { id: 'grupos' as const,     label: 'Mis Grupos', icon: Users     },
  { id: 'reglamento' as const, label: 'Reglamento', icon: BookOpen  },
]

export function DashboardTabs({ gruposContent, reglamentoContent }: DashboardTabsProps) {
  const [active, setActive] = useState<'grupos' | 'reglamento'>('grupos')

  return (
    <>
      {/* Tab bar */}
      <div
        className="sticky top-14 z-40 border-b border-white/8"
        style={{ background: 'rgba(6,13,31,0.92)', backdropFilter: 'blur(16px)' }}
      >
        <div className="container max-w-5xl flex">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-bold transition-all ${
                active === tab.id
                  ? 'border-[#00ff87] text-[#00ff87]'
                  : 'border-transparent text-white/35 hover:text-white/65'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content — both are rendered server-side; CSS hides the inactive one */}
      <div className={active === 'grupos' ? 'block' : 'hidden'}>
        {gruposContent}
      </div>
      <div className={active === 'reglamento' ? 'block' : 'hidden'}>
        <div className="container max-w-2xl py-8">
          {reglamentoContent}
        </div>
      </div>
    </>
  )
}
