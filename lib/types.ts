// User types
export interface User {
  id: string
  fid: string
  walletAddress: string
  username?: string
  avatar?: string
  createdAt: string
  preferences: UserPreferences
}

// User preferences
export interface UserPreferences {
  notificationsEnabled?: boolean
  defaultLocation?: string
  preferredModes?: TransitMode[]
  commuteTime?: string
}

// Transit types
export type TransitMode = 'bus' | 'metro' | 'train' | 'rideshare' | 'bike' | 'walk'

export interface TransitProvider {
  id: string
  name: string
  type: TransitMode
  apiEndpoint?: string
  logoUrl?: string
  supportedCities: string[]
}

// Route types
export interface RouteOption {
  id: string
  providerId: string
  origin: string
  destination: string
  mode: TransitMode
  cost: number
  duration: number // in minutes
  transfers: number
  eta: string
  status: RouteStatus
  fetchedAt: string
  steps?: RouteStep[]
}

export type RouteStatus = 'on-time' | 'delayed' | 'cancelled' | 'disrupted'

export interface RouteStep {
  instruction: string
  duration: number
  distance?: number
  mode: TransitMode
  line?: string
}

// Saved routes
export interface SavedRoute {
  id: string
  userId: string
  routeName: string
  origin: string
  destination: string
  preferredModes: TransitMode[]
  notificationsEnabled: boolean
  createdAt: string
  user?: User
  tripHistory?: TripHistory[]
  alerts?: Alert[]
}

// Trip history
export interface TripHistory {
  id: string
  userId: string
  savedRouteId?: string
  origin: string
  destination: string
  modes: TransitMode[]
  totalCost: number
  duration: number
  timestamp: string
  user?: User
  savedRoute?: SavedRoute
}

// Alert types
export interface Alert {
  id: string
  userId: string
  savedRouteId?: string
  alertType: AlertType
  message: string
  severity: AlertSeverity
  timestamp: string
  isRead: boolean
  user?: User
  savedRoute?: SavedRoute
}

export type AlertType =
  | 'disruption'
  | 'delay'
  | 'price-drop'
  | 'savings-report'
  | 'group-invite'

export type AlertSeverity = 'info' | 'warning' | 'error' | 'success'

// Pricing promotions
export interface PricingPromotion {
  id: string
  providerId: string
  promoCode: string
  discountPercent: number
  validFrom: string
  validUntil: string
  description: string
  provider?: TransitProvider
}

// Search and filter types
export interface RouteSearchParams {
  origin: string
  destination: string
  modes?: TransitMode[]
  maxCost?: number
  maxDuration?: number
  sortBy?: 'balanced' | 'fastest' | 'cheapest'
}

// Frame sharing types
export interface RouteFrame {
  routeId: string
  routeName: string
  origin: string
  destination: string
  eta: string
  cost: number
  participants?: string[]
  shareUrl: string
}

// API response types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

