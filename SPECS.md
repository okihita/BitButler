# BitButler Technical Specifications

## Environment

- **Node**: v22.21.1
- **Expo SDK**: 54
- **React Native**: 0.81.5
- **React**: 19.1.0

## Key Dependencies

| Package | Version | Notes |
|---------|---------|-------|
| expo-camera | ~17.0.9 | QR scanning |
| expo-router | ~6.0.15 | File-based navigation |
| react-native-mmkv | ^3.2.0 | Storage (v4 incompatible with new arch) |
| react-native-reanimated | ~4.1.1 | Requires new architecture |
| nativewind | ^4.2.1 | Tailwind styling |
| @tanstack/react-query | ^5.90.11 | API state management |
| zustand | ^5.0.9 | Client state |

## Android Configuration

- **Gradle**: 8.13 (set via `plugins/withGradleVersion.js`)
- **NDK**: 27.1.12297006 (set via `plugins/withNdkVersion.js`)
- **New Architecture**: Enabled (`app.json` → `android.newArchEnabled: true`)
- **Min SDK**: 24
- **Target SDK**: 36
- **Compile SDK**: 36

## iOS Configuration

- **New Architecture**: Enabled by default with Expo SDK 54
- **Bundle ID**: com.bitbutler.app

## Custom Expo Plugins

### `plugins/withGradleVersion.js`
Updates Gradle wrapper to 8.13 for compatibility with new architecture.

### `plugins/withNdkVersion.js`
Sets NDK version to 27.1.12297006 via gradle.properties.

## Known Issues & Solutions

1. **MMKV v4 crashes**: Use v3.x - v4 uses Nitro modules which have initialization issues
2. **Camera black screen**: Use `StyleSheet.absoluteFill` instead of className for CameraView
3. **Reanimated requires new arch**: Must enable `newArchEnabled` in app.json

## Build Commands

```bash
# Install dependencies
npm install

# Generate native projects
npx expo prebuild --clean

# Run on device
npx expo run:android
npx expo run:ios --device
```
