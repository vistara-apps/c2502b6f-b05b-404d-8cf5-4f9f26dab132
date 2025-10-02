'use client';

import { TRANSIT_MODES } from '@/lib/constants';
import type { TransitMode } from '@/lib/types';

interface IconBadgeProps {
  mode: TransitMode;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function IconBadge({ mode, size = 'md', showLabel = false }: IconBadgeProps) {
  const modeData = TRANSIT_MODES[mode];
  
  const sizeStyles = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`${sizeStyles[size]} rounded-full bg-surface flex items-center justify-center ${modeData.color}`}>
        {modeData.icon}
      </div>
      {showLabel && (
        <span className="text-sm text-muted">{modeData.label}</span>
      )}
    </div>
  );
}
