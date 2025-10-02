'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { SavedRoutesList } from '@/components/features/SavedRoutesList';
import { mockSavedRoutes } from '@/lib/mock-data';
import type { SavedRoute } from '@/lib/types';

export default function SavedPage() {
  const [routes, setRoutes] = useState(mockSavedRoutes);

  const handleToggleNotifications = (routeId: string) => {
    setRoutes(routes.map(route => 
      route.id === routeId 
        ? { ...route, notificationsEnabled: !route.notificationsEnabled }
        : route
    ));
  };

  const handleSelectRoute = (route: SavedRoute) => {
    console.log('Selected route:', route);
  };

  return (
    <AppShell>
      <div className="p-4 pb-24">
        <h1 className="text-2xl font-bold mb-6">Saved Routes</h1>
        
        <SavedRoutesList
          routes={routes}
          onSelect={handleSelectRoute}
          onToggleNotifications={handleToggleNotifications}
        />
      </div>
    </AppShell>
  );
}
