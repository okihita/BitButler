# QR Code Feature Implementation

## Overview
Added QR code generation and scanning capabilities to BitButler for seamless wallet address sharing and transaction initiation.

## Features Implemented

### 1. QR Code Display
- **Location:** `src/features/wallet/qr-display.tsx`
- **Functionality:** Displays wallet address as scannable QR code
- **UI:** Modal overlay with QR code and address text
- **Use Case:** Share your wallet address for receiving funds

### 2. QR Code Scanner
- **Location:** `src/features/wallet/qr-scanner.tsx`
- **Functionality:** Scans QR codes to capture recipient addresses
- **Features:**
  - Camera permission handling
  - Real-time barcode scanning
  - User-friendly permission prompts
- **Use Case:** Quickly input recipient address for sending funds

### 3. Updated Wallet Screen
- **Location:** `src/features/wallet/screen.tsx`
- **New Elements:**
  - "Show QR Code" button for receiving
  - Send section with address input
  - "Scan" button to launch QR scanner
  - Auto-fill scanned address into send field

## Dependencies Added

```json
{
  "react-native-qrcode-svg": "^6.3.2",
  "expo-camera": "~15.0.16",
  "react-native-svg": "15.8.0"
}
```

## Configuration Changes

### app.json
- Added `expo-camera` plugin with permission description
- Added camera permissions for Android
- Added camera usage description for iOS

### Android Permissions
```xml
<uses-permission android:name="android.permission.CAMERA" />
```

### iOS Info.plist
```
NSCameraUsageDescription: "Camera access is required to scan QR codes for wallet addresses"
```

## User Flow

### Receiving Funds
1. User opens Wallet screen
2. Taps "Show QR Code" button
3. QR code modal displays with wallet address
4. Sender scans the QR code
5. User taps "Close" to dismiss

### Sending Funds
1. User opens Wallet screen
2. Scrolls to Send section
3. Taps "Scan" button
4. Camera opens with QR scanner
5. Points camera at recipient's QR code
6. Address auto-fills in input field
7. Alert confirms successful scan

## Technical Details

### QR Generation
- Uses `react-native-qrcode-svg` for SVG-based QR codes
- 200x200 pixel size for optimal scanning
- Displays full address below QR for manual verification

### QR Scanning
- Uses `expo-camera` with `CameraView` component
- Barcode scanning enabled by default
- Prevents duplicate scans with 2-second cooldown
- Graceful permission handling with fallback UI

## Testing Checklist

- [ ] QR code displays correctly with wallet address
- [ ] QR code is scannable by external apps
- [ ] Camera permission request appears on first scan
- [ ] Scanner successfully reads QR codes
- [ ] Scanned address populates send field
- [ ] Modal dismisses properly
- [ ] Works on both Android and iOS
- [ ] Handles permission denial gracefully

## Future Enhancements

1. **Amount Encoding:** Include amount in QR code (BIP21 format)
2. **Share QR:** Export QR code as image
3. **Address Validation:** Verify Lisk address format before accepting scan
4. **Transaction History:** Show recent transactions with QR scan indicator
5. **Multiple Formats:** Support different crypto address formats
