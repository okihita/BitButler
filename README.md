# BitButler

A crypto management chatbot built on Lisk blockchain.

## Tech Stack

- **Framework**: Expo CNG
- **Navigation**: Expo Router (file-based)
- **API**: TanStack Query
- **State**: Zustand
- **Storage**: React Native MMKV
- **Lists**: FlashList
- **Styling**: NativeWind v4
- **Testing**: Maestro

## Project Structure

```
src/
├── features/          # Feature-based modules
│   ├── auth/         # Authentication logic & screens
│   ├── chat/         # Chat functionality
│   └── wallet/       # Wallet management
├── ui/               # Shared UI components
└── lib/              # Third-party wrappers & utilities
```

## Setup

```bash
npm install
npx expo prebuild
npm run ios # or npm run android
```

## Testing

```bash
maestro test .maestro/auth-flow.yaml
```

## Features

### QR Code Support
- **Generate QR Code**: Display your wallet address as a QR code for easy receiving
- **Scan QR Code**: Scan recipient addresses using your device camera for sending funds

### Wallet Management
- View balance and wallet address
- Send and receive LSK tokens
- Real-time balance updates via Lisk Service API

