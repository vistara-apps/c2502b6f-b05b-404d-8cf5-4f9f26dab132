export interface User {
  fid: string;
  walletAddress: string;
  username: string;
  avatar?: string;
  createdAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  defaultOrigin?: string;
  preferredModes: TransitMode[];
  notificationsEnabled: boolean;
  sortPreference: 'balanced' | 'fastest' | 'cheapest';
}

export interface SavedRoute {
  id: string;
  userId: string;
  routeName: string;
  origin: string;
  destination: string;
  preferredModes: TransitMode[];
  notificationsEnabled: boolean;
  createdAt: Date;
}

export interface TripHistory {
  id: string;
  userId: string;
  savedRouteId?: string;
  origin: string;
  destination: string;
  modes: TransitMode[];
  totalCost: number;
  duration: number;
  timestamp: Date;
}

export interface TransitProvider {
  providerId: string;
  name: string;
  type: TransitMode;
  apiEndpoint: string;
  logoUrl: string;
  supportedCities: string[];
}

export interface RouteOption {
  id: string;
  providerId: string;
  origin: string;
  destination: string;
  mode: TransitMode;
  cost: number;
  duration: number;
  transfers: number;
  eta: Date;
  status: RouteStatus;
  fetchedAt: Date;
  steps?: RouteStep[];
}

export interface RouteStep {
  mode: TransitMode;
  from: string;
  to: string;
  duration: number;
  distance?: number;
  line?: string;
}

export interface Alert {
  id: string;
  userId: string;
  savedRouteId: string;
  alertType: AlertType;
  message: string;
  severity: 'info' | 'warning' | 'error';
  timestamp: Date;
  isRead: boolean;
}

export interface PricingPromotion {
  id: string;
  providerId: string;
  promoCode: string;
  discountPercent: number;
  validFrom: Date;
  validUntil: Date;
  description: string;
}

export type TransitMode = 'bus' | 'metro' | 'train' | 'rideshare' | 'bike';
export type RouteStatus = 'on-time' | 'delayed' | 'cancelled' | 'unknown';
export type AlertType = 'disruption' | 'price-drop' | 'savings-report' | 'friend-joined' | 'commute-check';

export interface SearchParams {
  origin: string;
  destination: string;
  modes?: TransitMode[];
  departureTime?: Date;
}
