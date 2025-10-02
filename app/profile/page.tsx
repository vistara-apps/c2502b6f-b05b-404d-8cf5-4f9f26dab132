'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Address } from '@coinbase/onchainkit/identity';
import { Settings2, TrendingUp, Bell, CreditCard } from 'lucide-react';
import { PREMIUM_FEATURES } from '@/lib/constants';

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="p-4 pb-24">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>

        {/* Wallet Connection */}
        <div className="glass-card p-6 mb-6">
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16" />
                <div className="flex-1">
                  <Name className="font-semibold text-lg" />
                  <Address className="text-sm text-muted" />
                </div>
              </div>
            </ConnectWallet>
          </Wallet>
        </div>

        {/* Stats */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-success" />
            Your Transit Stats
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted">Total Trips</span>
              <span className="font-semibold">127</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Money Saved</span>
              <span className="font-semibold text-success">$47.50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Avg. Trip Time</span>
              <span className="font-semibold">24 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">CO₂ Saved</span>
              <span className="font-semibold text-success">42 kg</span>
            </div>
          </div>
        </div>

        {/* Premium Features */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <CreditCard size={20} className="text-accent" />
            Premium Features
          </h2>
          <div className="space-y-3">
            {Object.values(PREMIUM_FEATURES).map((feature) => (
              <div key={feature.name} className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="font-medium text-sm">{feature.name}</p>
                  <p className="text-xs text-muted mt-1">{feature.description}</p>
                </div>
                <Button variant="secondary" size="sm">
                  ${feature.price}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-3">
          <button className="w-full glass-card p-4 flex items-center justify-between hover:bg-surface-hover transition-all duration-200">
            <div className="flex items-center gap-3">
              <Bell size={20} />
              <span>Notification Settings</span>
            </div>
            <span className="text-muted">→</span>
          </button>
          
          <button className="w-full glass-card p-4 flex items-center justify-between hover:bg-surface-hover transition-all duration-200">
            <div className="flex items-center gap-3">
              <Settings2 size={20} />
              <span>App Preferences</span>
            </div>
            <span className="text-muted">→</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
}
