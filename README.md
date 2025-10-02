# RouteRover - Base MiniApp

One app. All transit. Best route, best price.

## Features

- 🔍 **Unified Route Search**: Compare all transit options (bus, metro, train, rideshare, bike) in one search
- 🚨 **Live Disruption Alerts**: Get instant notifications when your saved routes are delayed
- 💰 **Smart Pass Calculator**: Analyze your trips to find the optimal pass combination
- 📉 **Price Drop Notifications**: Never miss promotions and discounts
- 🤝 **Social Co-Planning**: Share routes as Farcaster Frames and plan trips with friends
- ⭐ **Saved Routes**: Save frequent routes and enable commute rituals

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 with OnchainKit
- **Styling**: Tailwind CSS with custom design system
- **Social**: Farcaster Frames integration
- **Payments**: Micro-transactions via Base

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Design System

The app uses a personalized transit theme:
- **Background**: Dark teal (#1a2e2e)
- **Accent**: Coral (#ff6b6b)
- **Surface**: Elevated dark teal
- **Borders**: Soft rounded (10-16px)

## Premium Features

- Smart Pass Analysis: $1.50
- Priority Disruption Alerts: $0.50
- Historical Price Tracking: $1.00

All payments are on-chain via Base L2 with transparent receipts.

## License

MIT
