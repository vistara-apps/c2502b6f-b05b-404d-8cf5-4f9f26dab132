import type { TransitMode } from './types'

// Transit mode configurations
export const TRANSIT_MODES: Record<TransitMode, { label: string; icon: string; color: string }> = {
  bus: { label: 'Bus', icon: '🚌', color: 'text-blue-500' },
  metro: { label: 'Metro', icon: '🚇', color: 'text-purple-500' },
  train: { label: 'Train', icon: '🚆', color: 'text-green-500' },
  rideshare: { label: 'Rideshare', icon: '🚗', color: 'text-orange-500' },
  bike: { label: 'Bike', icon: '🚲', color: 'text-cyan-500' },
  walk: { label: 'Walk', icon: '🚶', color: 'text-gray-500' },
}

// Sort options for route results
export const SORT_OPTIONS = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'fastest', label: 'Fastest' },
  { value: 'cheapest', label: 'Cheapest' },
] as const

// Alert types and their configurations
export const ALERT_TYPES = {
  disruption: {
    label: 'Route Disruption',
    icon: '⚠️',
    color: 'text-warning',
    action: 'View Alternatives',
  },
  delay: {
    label: 'Delay Alert',
    icon: '⏰',
    color: 'text-warning',
    action: 'Check Status',
  },
  'price-drop': {
    label: 'Price Drop',
    icon: '💰',
    color: 'text-success',
    action: 'View Deal',
  },
  'savings-report': {
    label: 'Savings Report',
    icon: '📊',
    color: 'text-accent',
    action: 'View Report',
  },
  'group-invite': {
    label: 'Group Invite',
    icon: '👥',
    color: 'text-primary',
    action: 'Join Trip',
  },
} as const

// Default user preferences
export const DEFAULT_USER_PREFERENCES = {
  notificationsEnabled: true,
  preferredModes: ['bus', 'metro', 'train'] as TransitMode[],
  commuteTime: '08:00',
}

// API endpoints
export const API_ENDPOINTS = {
  users: '/api/users',
  routes: '/api/routes',
  alerts: '/api/alerts',
  transit: '/api/transit',
} as const

// Payment amounts (in USDC)
export const PAYMENT_AMOUNTS = {
  smartPassAnalysis: 1.50,
  priorityAlerts: 0.50,
  historicalTracking: 2.00,
} as const

// Notification settings
export const NOTIFICATION_FREQUENCIES = {
  instant: 'Instant',
  '15min': 'Every 15 minutes',
  '1hour': 'Every hour',
  daily: 'Daily summary',
} as const

// Route status configurations
export const ROUTE_STATUSES = {
  'on-time': { label: 'On Time', color: 'text-success', icon: '✅' },
  delayed: { label: 'Delayed', color: 'text-warning', icon: '⏰' },
  cancelled: { label: 'Cancelled', color: 'text-error', icon: '❌' },
  disrupted: { label: 'Disrupted', color: 'text-error', icon: '⚠️' },
} as const

// Time constants
export const TIME_CONSTANTS = {
  ALERT_CHECK_INTERVAL: 5 * 60 * 1000, // 5 minutes
  CACHE_DURATION: 10 * 60 * 1000, // 10 minutes
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
} as const

// Location defaults
export const LOCATION_DEFAULTS = {
  defaultCity: 'New York',
  searchRadius: 50, // km
} as const

// Frame sharing templates
export const FRAME_TEMPLATES = {
  routeShare: {
    title: '🚇 Join my trip!',
    description: 'Check out this route I found on RouteRover',
    imageUrl: '/api/frames/route-image',
  },
  groupTrip: {
    title: '👥 Group trip planning',
    description: 'Planning a trip with friends using RouteRover',
    imageUrl: '/api/frames/group-image',
  },
} as const

