'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SearchBar } from '@/components/features/SearchBar';
import { RouteCard } from '@/components/features/RouteCard';
import { AlertBanner } from '@/components/features/AlertBanner';
import { Button } from '@/components/ui/Button';
import { LoginPrompt } from '@/components/auth/LoginPrompt';
import { useUserContext } from '@/components/providers/UserProvider';
import { mockRouteOptions, mockAlerts } from '@/lib/mock-data';
import { SORT_OPTIONS } from '@/lib/constants';
import type { RouteOption } from '@/lib/types';
import { TrendingUp, Zap, DollarSign } from 'lucide-react';

export default function HomePage() {
  const { user, isAuthenticated, isLoading } = useUserContext();
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [alerts] = useState(mockAlerts);
  const [sortBy, setSortBy] = useState<'balanced' | 'fastest' | 'cheapest'>('balanced');
  const [isSearching, setIsSearching] = useState(false);

  // Show login prompt if not authenticated
  if (!isAuthenticated && !isLoading) {
    return <LoginPrompt />;
  }

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted">Loading RouteRover...</p>
        </div>
      </div>
    );
  }

  const handleSearch = (origin: string, destination: string) => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setRoutes(mockRouteOptions);
      setIsSearching(false);
    }, 1000);
  };

  const sortedRoutes = [...routes].sort((a, b) => {
    if (sortBy === 'fastest') return a.duration - b.duration;
    if (sortBy === 'cheapest') return a.cost - b.cost;
    // Balanced: normalize and combine time and cost
    const scoreA = (a.duration / 60) + (a.cost / 5);
    const scoreB = (b.duration / 60) + (b.cost / 5);
    return scoreA - scoreB;
  });

  return (
    <AppShell>
      <div className="p-4 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">RouteRover</h1>
          <p className="text-muted">One app. All transit. Best route, best price.</p>
          {user && (
            <p className="text-sm text-accent mt-1">Welcome back, {user.username || 'traveler'}!</p>
          )}
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="space-y-3 mb-6">
            {alerts.slice(0, 2).map((alert) => (
              <AlertBanner key={alert.id} alert={alert} />
            ))}
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="glass-card p-3 text-center">
            <TrendingUp size={20} className="mx-auto text-success mb-1" />
            <p className="text-xs text-muted">Saved</p>
            <p className="text-lg font-semibold">$47</p>
          </div>
          <div className="glass-card p-3 text-center">
            <Zap size={20} className="mx-auto text-accent mb-1" />
            <p className="text-xs text-muted">Avg Time</p>
            <p className="text-lg font-semibold">24m</p>
          </div>
          <div className="glass-card p-3 text-center">
            <DollarSign size={20} className="mx-auto text-warning mb-1" />
            <p className="text-xs text-muted">This Month</p>
            <p className="text-lg font-semibold">$87</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Results */}
        {isSearching && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-4 animate-pulse">
                <div className="h-4 bg-surface-hover rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-surface-hover rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {routes.length > 0 && !isSearching && (
          <>
            {/* Sort Options */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value as typeof sortBy)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    sortBy === option.value
                      ? 'bg-accent text-white'
                      : 'bg-surface text-muted hover:bg-surface-hover'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Route Cards */}
            <div className="space-y-3">
              {sortedRoutes.map((route) => (
                <RouteCard
                  key={route.id}
                  route={route}
                  variant="detailed"
                  onSelect={() => console.log('Selected route:', route.id)}
                />
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-3">
              <Button variant="primary" className="w-full">
                Save This Route
              </Button>
              <Button variant="secondary" className="w-full">
                Share as Frame
              </Button>
            </div>
          </>
        )}

        {/* Empty State */}
        {routes.length === 0 && !isSearching && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚇</div>
            <h2 className="text-xl font-semibold mb-2">Find Your Best Route</h2>
            <p className="text-muted mb-6">
              Compare all transit options in one search
            </p>
            <div className="space-y-2 text-sm text-muted">
              <p>✓ Real-time ETAs across all providers</p>
              <p>✓ Smart price comparisons</p>
              <p>✓ Instant disruption alerts</p>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
