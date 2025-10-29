# $PTCH: The Glitch Fixer

A retro-themed Base Mini App for the $PTCH meme coin, featuring gas-sponsored transactions and Farcaster-native social features.

## Features

- 🎮 Retro computer aesthetic with glitch effects
- 💰 Gas-sponsored $PTCH transactions via OnchainKit
- 🔗 Seamless Farcaster integration with MiniKit
- 📱 Mobile-first responsive design
- ⚡ One-click "Apply Patch" functionality
- 🎨 Coinbase theme with dark navy background

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2)
- **Wallet**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster MiniKit
- **Styling**: Tailwind CSS with custom retro theme
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` from `.env.local.example` and add your API keys:
```bash
cp .env.local.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Get from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)
- `NEXT_PUBLIC_PAYMASTER_URL`: Paymaster endpoint for gas sponsorship

## Deployment

Deploy to Vercel or any Next.js-compatible platform:

```bash
npm run build
npm start
```

## Farcaster Frame

The app includes a Farcaster Frame manifest at `/.well-known/farcaster.json` for seamless integration with Base App.

## License

MIT
