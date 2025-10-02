'use client';

import { type ReactNode } from 'react';
import { Navigation } from './Navigation';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-md mx-auto">
        <main className={variant === 'glass' ? 'glass-card min-h-screen' : ''}>
          {children}
        </main>
        <Navigation />
      </div>
    </div>
  );
}
