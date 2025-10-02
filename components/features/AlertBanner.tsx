'use client';

import type { Alert } from '@/lib/types';
import { AlertCircle, Info, AlertTriangle, CheckCircle } from 'lucide-react';

interface AlertBannerProps {
  alert: Alert;
  onDismiss?: () => void;
}

export function AlertBanner({ alert, onDismiss }: AlertBannerProps) {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    error: AlertCircle,
  };

  const Icon = icons[alert.severity];

  const variantClass = {
    info: 'alert-info',
    warning: 'alert-warning',
    error: 'alert-error',
  }[alert.severity];

  return (
    <div className={`alert-banner ${variantClass}`}>
      <Icon size={20} className="flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium">{alert.message}</p>
        <p className="text-xs text-muted mt-1">
          {alert.timestamp.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit' 
          })}
        </p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-muted hover:text-fg transition-colors duration-200"
          aria-label="Dismiss alert"
        >
          ×
        </button>
      )}
    </div>
  );
}
