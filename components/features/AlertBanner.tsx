'use client'

import { X, AlertTriangle, Info, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ALERT_TYPES } from '@/lib/constants'
import type { Alert } from '@/lib/types'

interface AlertBannerProps {
  alert: Alert
  onDismiss?: () => void
  className?: string
}

export function AlertBanner({ alert, onDismiss, className }: AlertBannerProps) {
  const alertConfig = ALERT_TYPES[alert.alertType]

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'success': return CheckCircle
      case 'warning': return AlertTriangle
      case 'error': return AlertCircle
      default: return Info
    }
  }

  const getSeverityColors = (severity: string) => {
    switch (severity) {
      case 'success':
        return 'bg-success/10 border-success/20 text-success'
      case 'warning':
        return 'bg-warning/10 border-warning/20 text-warning'
      case 'error':
        return 'bg-error/10 border-error/20 text-error'
      default:
        return 'bg-primary/10 border-primary/20 text-primary'
    }
  }

  const Icon = getSeverityIcon(alert.severity)

  return (
    <div
      className={cn(
        'relative border rounded-lg p-3',
        getSeverityColors(alert.severity),
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon size={20} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium">{alertConfig.label}</span>
            <span className="text-xs opacity-75">
              {new Date(alert.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
          <p className="text-sm">{alert.message}</p>
          <button className="text-sm font-medium mt-2 hover:underline">
            {alertConfig.action} →
          </button>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 p-1 hover:bg-black/10 rounded transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

