'use client'

import { ReactNode } from 'react'
import { Home, Search, Heart, Bell, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: ReactNode
  className?: string
}

const navigationItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Search, label: 'Search', href: '/search' },
  { icon: Heart, label: 'Saved', href: '/saved' },
  { icon: Bell, label: 'Alerts', href: '/alerts' },
  { icon: User, label: 'Profile', href: '/profile' },
]

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className={cn('pb-16', className)}>
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-50">
        <div className="flex items-center justify-around px-2 py-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = item.href === '/' // For now, assume home is active

            return (
              <button
                key={item.label}
                className={cn(
                  'flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1',
                  isActive
                    ? 'text-accent'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                )}
              >
                <Icon size={20} className="mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

