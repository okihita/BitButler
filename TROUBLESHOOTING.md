# BitButler - Troubleshooting Log

## Android Build Issues

### Issue 1: Gradle Cannot Find Node Command
**Problem:** Gradle build failed with error "A problem occurred starting process 'command 'node''"

**Root Cause:** When using NVM (Node Version Manager), the `node` command is not in the system PATH that Gradle uses. Gradle spawns processes that don't inherit the shell's NVM environment.

**Solution:** Created a symlink to make node globally accessible:
```bash
sudo ln -sf /Users/okihita/.nvm/versions/node/v22.21.1/bin/node /usr/local/bin/node
```

**Alternative Approaches Tried:**
- Modified `settings.gradle` to use full node path - Failed due to Gradle syntax restrictions
- Added node path to `gradle.properties` - Didn't work as Gradle doesn't read custom properties for process execution
- Set PATH in Gradle command - Gradle daemon doesn't inherit environment variables

---

### Issue 2: React Native MMKV Compatibility
**Problem:** Build failed with compilation errors in `react-native-mmkv` v3.0.0 with React Native 0.76

**Error Messages:**
- `cannot find symbol: class NativeMmkvPlatformContextSpec`
- Multiple compilation errors in MMKV Java files

**Root Cause:** `react-native-mmkv` v3.0.0 uses the new React Native architecture APIs that aren't fully compatible with RN 0.76.0

**Solution:** Downgraded to compatible version:
```bash
npm install react-native-mmkv@2.12.2
```

---

### Issue 3: Kotlin Version Mismatch
**Problem:** Compose Compiler version mismatch error:
```
This version (1.5.15) of the Compose Compiler requires Kotlin version 1.9.25 
but you appear to be using Kotlin version 1.9.24
```

**Root Cause:** `expo-modules-core` (v2.2.3) has hardcoded Kotlin version 1.9.24 in its build configuration, while the project's root `build.gradle` specifies 1.9.25.

**Solution:** Downgraded Kotlin version to match expo-modules-core:
```properties
# android/gradle.properties
android.kotlinVersion=1.9.24
```

**Why This Works:** The Compose Compiler version map in expo-modules-core:
- Kotlin 1.9.24 → Compose Compiler 1.5.14
- Kotlin 1.9.25 → Compose Compiler 1.5.15

By using 1.9.24, we get the matching Compose Compiler version.

**Alternative Approaches Tried:**
- Setting `android.suppressKotlinVersionCompatibilityCheck=true` - Didn't suppress the error
- Cleaning Gradle cache - Didn't resolve version detection
- Forcing Kotlin 1.9.25 - expo-modules-core still compiled with 1.9.24

---

## QR Code Feature Implementation

### Dependencies Added
```bash
npm install react-native-qrcode-svg expo-camera react-native-svg
```

### Components Created
1. **QRDisplay** (`src/features/wallet/qr-display.tsx`)
   - Modal-based QR code display
   - Shows wallet address as QR code for receiving funds

2. **QRScanner** (`src/features/wallet/qr-scanner.tsx`)
   - Camera-based QR scanner
   - Handles camera permissions
   - Scans recipient addresses for sending

3. **Updated WalletScreen** (`src/features/wallet/screen.tsx`)
   - Integrated QR display and scanner
   - Added send address input with scan button

### Key Implementation Details
- Used `expo-camera` for cross-platform camera access
- `react-native-qrcode-svg` for QR generation (requires `react-native-svg`)
- Modal-based UI for non-intrusive UX
- Permission handling with user-friendly prompts

---

## Build Configuration Summary

### Final Working Configuration
- **React Native:** 0.76.0
- **Expo SDK:** ~52.0.0
- **Kotlin:** 1.9.24
- **Gradle:** 8.10.2
- **Android Gradle Plugin:** 8.6.0
- **react-native-mmkv:** 2.12.2
- **Node:** v22.21.1 (symlinked to /usr/local/bin/node)

### Critical Files Modified
1. `android/gradle.properties` - Added Kotlin version override
2. `/usr/local/bin/node` - Created symlink for Gradle
3. `package.json` - Downgraded react-native-mmkv

---

## Lessons Learned

1. **NVM and Build Tools:** Build tools like Gradle need direct access to Node, not through shell wrappers
2. **Version Compatibility:** Always check library compatibility with React Native version before upgrading
3. **Expo Modules:** Expo's native modules may lag behind latest Kotlin versions
4. **Dependency Resolution:** Sometimes downgrading is more practical than forcing upgrades
5. **Build Cache:** Gradle's build cache can mask configuration changes - clean when troubleshooting
