'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SearchBar } from '@/components/features/SearchBar';
import { RouteCard } from '@/components/features/RouteCard';
import { mockRouteOptions } from '@/lib/mock-data';
import type { RouteOption } from '@/lib/types';
import { Filter } from 'lucide-react';

export default function SearchPage() {
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (origin: string, destination: string) => {
    setIsSearching(true);
    setTimeout(() => {
      setRoutes(mockRouteOptions);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <AppShell>
      <div className="p-4 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Search Routes</h1>
          <button className="p-2 hover:bg-surface rounded-lg transition-colors duration-200">
            <Filter size={20} />
          </button>
        </div>

        <SearchBar onSearch={handleSearch} />

        {isSearching && (
          <div className="mt-6 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-4 animate-pulse">
                <div className="h-4 bg-surface-hover rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-surface-hover rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {routes.length > 0 && !isSearching && (
          <div className="mt-6 space-y-3">
            {routes.map((route) => (
              <RouteCard
                key={route.id}
                route={route}
                variant="detailed"
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
