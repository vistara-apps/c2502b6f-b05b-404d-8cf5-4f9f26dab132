import type { RouteOption, Alert, TransitProvider, SavedRoute, TripHistory } from './types'

// Mock transit providers
export const mockTransitProviders: TransitProvider[] = [
  {
    id: '1',
    name: 'NYC MTA',
    type: 'metro',
    apiEndpoint: 'https://api.mta.nyc',
    logoUrl: '/logos/mta.png',
    supportedCities: JSON.stringify(['New York', 'Brooklyn', 'Queens']),
  },
  {
    id: '2',
    name: 'Uber',
    type: 'rideshare',
    apiEndpoint: 'https://api.uber.com',
    logoUrl: '/logos/uber.png',
    supportedCities: JSON.stringify(['New York', 'Los Angeles', 'Chicago']),
  },
  {
    id: '3',
    name: 'Lime',
    type: 'bike',
    apiEndpoint: 'https://api.lime.bike',
    logoUrl: '/logos/lime.png',
    supportedCities: JSON.stringify(['New York', 'San Francisco', 'Austin']),
  },
]

// Mock route options
export const mockRouteOptions: RouteOption[] = [
  {
    id: '1',
    providerId: '1',
    origin: 'Times Square',
    destination: 'Central Park',
    mode: 'metro',
    cost: 2.90,
    duration: 15,
    transfers: 0,
    eta: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    status: 'on-time',
    fetchedAt: new Date().toISOString(),
    steps: JSON.stringify([
      {
        instruction: 'Take N/Q/R train from Times Square to 5th Ave',
        duration: 15,
        mode: 'metro',
        line: 'N/Q/R',
      },
    ]),
  },
  {
    id: '2',
    providerId: '2',
    origin: 'Times Square',
    destination: 'Central Park',
    mode: 'rideshare',
    cost: 12.50,
    duration: 8,
    transfers: 0,
    eta: new Date(Date.now() + 8 * 60 * 1000).toISOString(),
    status: 'on-time',
    fetchedAt: new Date().toISOString(),
    steps: JSON.stringify([
      {
        instruction: 'Uber XL pickup in 2 min',
        duration: 8,
        mode: 'rideshare',
      },
    ]),
  },
  {
    id: '3',
    providerId: '1',
    origin: 'Times Square',
    destination: 'Central Park',
    mode: 'bus',
    cost: 2.90,
    duration: 25,
    transfers: 1,
    eta: new Date(Date.now() + 25 * 60 * 1000).toISOString(),
    status: 'delayed',
    fetchedAt: new Date().toISOString(),
    steps: JSON.stringify([
      {
        instruction: 'Take M104 bus to Columbus Circle',
        duration: 12,
        mode: 'bus',
        line: 'M104',
      },
      {
        instruction: 'Walk to Central Park',
        duration: 13,
        mode: 'walk',
      },
    ]),
  },
  {
    id: '4',
    providerId: '3',
    origin: 'Times Square',
    destination: 'Central Park',
    mode: 'bike',
    cost: 0,
    duration: 20,
    transfers: 0,
    eta: new Date(Date.now() + 20 * 60 * 1000).toISOString(),
    status: 'on-time',
    fetchedAt: new Date().toISOString(),
    steps: JSON.stringify([
      {
        instruction: 'Lime bike rental available',
        duration: 20,
        mode: 'bike',
      },
    ]),
  },
]

// Mock alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    userId: 'user-1',
    savedRouteId: 'route-1',
    alertType: 'disruption',
    message: 'Red Line delayed 20 min. Tap for alternatives',
    severity: 'warning',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    isRead: false,
  },
  {
    id: '2',
    userId: 'user-1',
    alertType: 'price-drop',
    message: 'Uber 20% off to airport today only!',
    severity: 'success',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    isRead: false,
  },
]

// Mock saved routes
export const mockSavedRoutes: SavedRoute[] = [
  {
    id: 'route-1',
    userId: 'user-1',
    routeName: 'Home to Work',
    origin: 'Brooklyn Heights',
    destination: 'Manhattan Office',
    preferredModes: ['metro', 'bus'],
    notificationsEnabled: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'route-2',
    userId: 'user-1',
    routeName: 'Airport Run',
    origin: 'Midtown Manhattan',
    destination: 'JFK Airport',
    preferredModes: ['rideshare', 'metro'],
    notificationsEnabled: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Mock trip history
export const mockTripHistory: TripHistory[] = [
  {
    id: 'trip-1',
    userId: 'user-1',
    savedRouteId: 'route-1',
    origin: 'Brooklyn Heights',
    destination: 'Manhattan Office',
    modes: ['metro'],
    totalCost: 2.90,
    duration: 22,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'trip-2',
    userId: 'user-1',
    savedRouteId: 'route-1',
    origin: 'Brooklyn Heights',
    destination: 'Manhattan Office',
    modes: ['bus'],
    totalCost: 2.90,
    duration: 35,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'trip-3',
    userId: 'user-1',
    savedRouteId: 'route-2',
    origin: 'Midtown Manhattan',
    destination: 'JFK Airport',
    modes: ['rideshare'],
    totalCost: 45.00,
    duration: 45,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// Mock user data
export const mockUser = {
  id: 'user-1',
  fid: '12345',
  walletAddress: '0x1234567890123456789012345678901234567890',
  username: 'johndoe',
  avatar: 'https://example.com/avatar.jpg',
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  preferences: JSON.stringify({
    notificationsEnabled: true,
    preferredModes: ['metro', 'bus', 'rideshare'],
    commuteTime: '08:30',
  }),
}

