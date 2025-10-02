'use client';

import { IconBadge } from '@/components/ui/IconBadge';
import { PriceTag } from '@/components/ui/PriceTag';
import type { RouteOption } from '@/lib/types';
import { Clock, ArrowRight } from 'lucide-react';

interface RouteCardProps {
  route: RouteOption;
  variant?: 'compact' | 'detailed' | 'comparison';
  onSelect?: () => void;
}

export function RouteCard({ route, variant = 'compact', onSelect }: RouteCardProps) {
  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatETA = (eta: Date) => {
    return eta.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div 
      className="route-card"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.()}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <IconBadge mode={route.mode} size="md" />
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Clock size={14} />
                <span>{formatDuration(route.duration)}</span>
                {route.transfers > 0 && (
                  <>
                    <span>•</span>
                    <span>{route.transfers} transfer{route.transfers > 1 ? 's' : ''}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {variant === 'detailed' && route.steps && (
            <div className="space-y-2 mt-3 pl-11">
              {route.steps.map((step, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <IconBadge mode={step.mode} size="sm" />
                  <span className="text-muted">{step.from}</span>
                  <ArrowRight size={14} className="text-muted" />
                  <span className="text-muted">{step.to}</span>
                  {step.line && (
                    <span className="text-xs bg-surface-hover px-2 py-0.5 rounded">
                      {step.line}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-1">
          <PriceTag amount={route.cost} />
          <span className="text-xs text-muted">
            ETA {formatETA(route.eta)}
          </span>
          {route.status === 'delayed' && (
            <span className="text-xs text-warning">Delayed</span>
          )}
        </div>
      </div>
    </div>
  );
}
