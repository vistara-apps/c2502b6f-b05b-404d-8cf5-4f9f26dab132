'use client'

import { useUser } from '@/hooks/useUser'
import { Button } from '@/components/ui/Button'
import { AlertBanner } from '@/components/features/AlertBanner'

export function LoginPrompt() {
  const { login, isLoading, isMiniKitAvailable } = useUser()

  if (!isMiniKitAvailable) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <AlertBanner
            alert={{
              id: 'minikit-unavailable',
              alertType: 'disruption',
              message: 'RouteRover requires Base MiniKit. Please open this app in the Base Wallet.',
              severity: 'error',
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-surface">
      <div className="max-w-md w-full space-y-8">
        {/* Logo/Branding */}
        <div className="text-center">
          <div className="text-6xl mb-4">🚇</div>
          <h1 className="text-3xl font-bold mb-2">RouteRover</h1>
          <p className="text-muted text-lg">One app. All transit. Best route, best price.</p>
        </div>

        {/* Features */}
        <div className="space-y-4">
          <div className="glass-card p-4">
            <h3 className="font-semibold mb-2">✨ Smart Route Search</h3>
            <p className="text-sm text-muted">Compare all transit options in one search with live ETAs and prices.</p>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold mb-2">🚨 Live Disruption Alerts</h3>
            <p className="text-sm text-muted">Get instant notifications when your routes are delayed or disrupted.</p>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold mb-2">💰 Smart Pass Calculator</h3>
            <p className="text-sm text-muted">Save money by optimizing your transit spending based on your habits.</p>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold mb-2">👥 Group Trip Planning</h3>
            <p className="text-sm text-muted">Share routes as Farcaster Frames and coordinate with friends.</p>
          </div>
        </div>

        {/* Login Button */}
        <div className="pt-4">
          <Button
            onClick={login}
            disabled={isLoading}
            className="w-full py-4 text-lg"
            variant="primary"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Connecting...
              </div>
            ) : (
              'Connect with Base Wallet'
            )}
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-muted">
          <p>By connecting, you agree to receive transit notifications and allow location access for route searches.</p>
        </div>
      </div>
    </div>
  )
}

