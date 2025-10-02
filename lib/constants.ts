export const TRANSIT_MODES = {
  bus: { label: 'Bus', icon: '🚌', color: 'text-blue-400' },
  metro: { label: 'Metro', icon: '🚇', color: 'text-purple-400' },
  train: { label: 'Train', icon: '🚆', color: 'text-green-400' },
  rideshare: { label: 'Rideshare', icon: '🚗', color: 'text-yellow-400' },
  bike: { label: 'Bike', icon: '🚲', color: 'text-orange-400' },
} as const;

export const SORT_OPTIONS = [
  { value: 'balanced', label: 'Balanced' },
  { value: 'fastest', label: 'Fastest' },
  { value: 'cheapest', label: 'Cheapest' },
] as const;

export const PREMIUM_FEATURES = {
  smartPassAnalysis: {
    name: 'Smart Pass Analysis',
    description: 'Analyze 30 days of trips to find optimal pass combination',
    price: 1.5,
  },
  priorityAlerts: {
    name: 'Priority Disruption Alerts',
    description: 'Get instant notifications for route disruptions',
    price: 0.5,
  },
  priceTracking: {
    name: 'Historical Price Tracking',
    description: 'Track price trends and get alerts for best deals',
    price: 1.0,
  },
} as const;
