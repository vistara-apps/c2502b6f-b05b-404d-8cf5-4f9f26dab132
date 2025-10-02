'use client'

import { Clock, DollarSign, Route, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TRANSIT_MODES } from '@/lib/constants'
import type { RouteOption } from '@/lib/types'

interface RouteCardProps {
  route: RouteOption
  variant?: 'compact' | 'detailed' | 'comparison'
  onSelect?: () => void
  className?: string
}

export function RouteCard({ route, variant = 'detailed', onSelect, className }: RouteCardProps) {
  const modeConfig = TRANSIT_MODES[route.mode]

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatCost = (cost: number) => {
    return cost === 0 ? 'Free' : `$${cost.toFixed(2)}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-time': return 'text-success'
      case 'delayed': return 'text-warning'
      case 'cancelled': return 'text-error'
      case 'disrupted': return 'text-error'
      default: return 'text-muted'
    }
  }

  if (variant === 'compact') {
    return (
      <div
        className={cn(
          'glass-card p-3 cursor-pointer hover:bg-surface-hover transition-colors',
          className
        )}
        onClick={onSelect}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{modeConfig.icon}</span>
            <div>
              <p className="font-medium text-sm">{modeConfig.label}</p>
              <p className="text-xs text-muted">{formatDuration(route.duration)}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold">{formatCost(route.cost)}</p>
            <p className={cn('text-xs', getStatusColor(route.status))}>
              {route.status.replace('-', ' ')}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'glass-card p-4 cursor-pointer hover:bg-surface-hover transition-colors',
        className
      )}
      onClick={onSelect}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{modeConfig.icon}</span>
          <div>
            <h3 className="font-semibold">{modeConfig.label}</h3>
            <p className="text-sm text-muted">
              {route.origin} → {route.destination}
            </p>
          </div>
        </div>
        <div className={cn('text-sm font-medium px-2 py-1 rounded-full', getStatusColor(route.status))}>
          {route.status.replace('-', ' ')}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-3">
        <div className="text-center">
          <Clock size={16} className="mx-auto text-muted mb-1" />
          <p className="text-sm font-medium">{formatDuration(route.duration)}</p>
          <p className="text-xs text-muted">Duration</p>
        </div>
        <div className="text-center">
          <DollarSign size={16} className="mx-auto text-muted mb-1" />
          <p className="text-sm font-medium">{formatCost(route.cost)}</p>
          <p className="text-xs text-muted">Cost</p>
        </div>
        <div className="text-center">
          <Route size={16} className="mx-auto text-muted mb-1" />
          <p className="text-sm font-medium">{route.transfers}</p>
          <p className="text-xs text-muted">Transfers</p>
        </div>
      </div>

      {/* ETA */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-accent" />
          <span className="text-sm text-accent font-medium">
            Arrive by {new Date(route.eta).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
        {variant === 'detailed' && (
          <button className="text-sm text-primary hover:underline">
            View Details →
          </button>
        )}
      </div>
    </div>
  )
}

