import type { RouteOption, SavedRoute, Alert } from './types';

export const mockRouteOptions: RouteOption[] = [
  {
    id: '1',
    providerId: 'metro-1',
    origin: 'Home',
    destination: 'Work',
    mode: 'metro',
    cost: 2.75,
    duration: 22,
    transfers: 0,
    eta: new Date(Date.now() + 22 * 60 * 1000),
    status: 'on-time',
    fetchedAt: new Date(),
    steps: [
      {
        mode: 'metro',
        from: 'Home Station',
        to: 'Work Station',
        duration: 22,
        line: 'Red Line',
      },
    ],
  },
  {
    id: '2',
    providerId: 'bus-1',
    origin: 'Home',
    destination: 'Work',
    mode: 'bus',
    cost: 2.0,
    duration: 35,
    transfers: 1,
    eta: new Date(Date.now() + 35 * 60 * 1000),
    status: 'on-time',
    fetchedAt: new Date(),
    steps: [
      {
        mode: 'bus',
        from: 'Home Stop',
        to: 'Transfer Hub',
        duration: 18,
        line: 'Route 42',
      },
      {
        mode: 'bus',
        from: 'Transfer Hub',
        to: 'Work Stop',
        duration: 17,
        line: 'Route 15',
      },
    ],
  },
  {
    id: '3',
    providerId: 'rideshare-1',
    origin: 'Home',
    destination: 'Work',
    mode: 'rideshare',
    cost: 12.5,
    duration: 15,
    transfers: 0,
    eta: new Date(Date.now() + 15 * 60 * 1000),
    status: 'on-time',
    fetchedAt: new Date(),
    steps: [
      {
        mode: 'rideshare',
        from: 'Home',
        to: 'Work',
        duration: 15,
      },
    ],
  },
];

export const mockSavedRoutes: SavedRoute[] = [
  {
    id: '1',
    userId: 'user-1',
    routeName: 'Home → Work',
    origin: 'Home',
    destination: 'Work',
    preferredModes: ['metro', 'bus'],
    notificationsEnabled: true,
    createdAt: new Date(),
  },
  {
    id: '2',
    userId: 'user-1',
    routeName: 'Home → Gym',
    origin: 'Home',
    destination: 'Gym',
    preferredModes: ['bike', 'bus'],
    notificationsEnabled: false,
    createdAt: new Date(),
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    userId: 'user-1',
    savedRouteId: '1',
    alertType: 'disruption',
    message: 'Red Line delayed 15 min. Tap for alternatives',
    severity: 'warning',
    timestamp: new Date(),
    isRead: false,
  },
  {
    id: '2',
    userId: 'user-1',
    savedRouteId: '1',
    alertType: 'price-drop',
    message: 'Uber 20% off to airport today only!',
    severity: 'info',
    timestamp: new Date(Date.now() - 3600000),
    isRead: false,
  },
];
