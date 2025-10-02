import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'RouteRover - One app. All transit. Best route, best price.',
  description: 'Aggregate all public transport options, compare routes and prices in real-time, and get smart notifications for delays and price drops.',
  openGraph: {
    title: 'RouteRover',
    description: 'One app. All transit. Best route, best price.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
