'use client';

import type { SavedRoute } from '@/lib/types';
import { Bookmark, Bell, BellOff } from 'lucide-react';

interface SavedRoutesListProps {
  routes: SavedRoute[];
  onSelect: (route: SavedRoute) => void;
  onToggleNotifications?: (routeId: string) => void;
}

export function SavedRoutesList({ routes, onSelect, onToggleNotifications }: SavedRoutesListProps) {
  if (routes.length === 0) {
    return (
      <div className="text-center py-12">
        <Bookmark size={48} className="mx-auto text-muted mb-4" />
        <p className="text-muted">No saved routes yet</p>
        <p className="text-sm text-muted mt-2">
          Search for a route and tap Save to add it here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {routes.map((route) => (
        <div
          key={route.id}
          className="glass-card p-4 cursor-pointer hover:bg-surface-hover transition-all duration-200"
          onClick={() => onSelect(route)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelect(route)}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-semibold text-fg mb-1">{route.routeName}</h3>
              <p className="text-sm text-muted">
                {route.origin} → {route.destination}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {route.preferredModes.map((mode) => (
                  <span key={mode} className="text-xs bg-surface-hover px-2 py-1 rounded">
                    {mode}
                  </span>
                ))}
              </div>
            </div>

            {onToggleNotifications && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleNotifications(route.id);
                }}
                className="p-2 hover:bg-surface rounded-lg transition-colors duration-200"
                aria-label={route.notificationsEnabled ? 'Disable notifications' : 'Enable notifications'}
              >
                {route.notificationsEnabled ? (
                  <Bell size={20} className="text-accent" />
                ) : (
                  <BellOff size={20} className="text-muted" />
                )}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
