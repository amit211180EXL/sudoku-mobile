# 🚀 Setup Guide - Sudoku Master Mobile App

Complete setup instructions for React Native Sudoku app.

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** v16+ installed
- **npm** or **yarn**
- **Expo Go** app (for testing on device)

---

## 🔧 Installation Steps

### 1. Navigate to Project Directory

```bash
cd sudoku-mobile
```

### 2. Install Dependencies

```bash
npm install
```

Or with yarn:

```bash
yarn install
```

### 3. Start Development Server

```bash
npm start
```

This will start the Metro bundler and show a QR code.

---

## 📱 Run on Your Device

### iOS (iPhone/iPad)

1. Install **Expo Go** from App Store
2. Open Camera app
3. Scan the QR code
4. App will open in Expo Go

### Android

1. Install **Expo Go** from Play Store
2. Open Expo Go app
3. Scan the QR code
4. App will load

### Emulators/Simulators

**iOS Simulator** (macOS only):
```bash
npm run ios
```

**Android Emulator**:
```bash
npm run android
```

**Web Browser**:
```bash
npm run web
```

---

## 📦 Project Dependencies

### Core Dependencies

- `expo` - Development platform
- `react-native` - Mobile framework
- `react` - UI library
- `typescript` - Type safety

### Navigation

- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigator
- `react-native-screens` - Native screen management
- `react-native-safe-area-context` - Safe area handling

### UI Components

- `react-native-paper` - Material Design components (optional)

---

## 🛠️ Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm run web` | Run in web browser |

---

## 🏗️ Build for Production

### Using Expo Build Service

**iOS**:
```bash
expo build:ios
```

**Android**:
```bash
expo build:android
```

### Using EAS Build (Recommended)

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to Expo:
```bash
eas login
```

3. Configure project:
```bash
eas build:configure
```

4. Build:
```bash
eas build --platform all
```

---

## 🐛 Common Issues & Solutions

### Issue: "Metro bundler won't start"

**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: "Dependencies not found"

**Solution:**
```bash
rm -rf node_modules
npm install
```

### Issue: "Expo Go won't connect"

**Solution:**
- Ensure device and computer are on same WiFi
- Try tunnel mode: `npm start --tunnel`
- Restart both Expo Go and Metro bundler

### Issue: "TypeScript errors"

**Solution:**
```bash
npm install --save-dev @types/react @types/react-native
```

---

## 📱 Testing on Physical Device

### iOS

1. Install **Expo Go** from App Store
2. Ensure iPhone and Mac on same network
3. Scan QR code with Camera app
4. App opens in Expo Go

### Android

1. Install **Expo Go** from Play Store
2. Open Expo Go app
3. Tap "Scan QR Code"
4. Scan the code from terminal
5. App loads

---

## 🔄 Updating Dependencies

```bash
npm update
```

Or check for outdated packages:

```bash
npm outdated
```

---

## 🌐 Environment Setup

### For iOS Development

- macOS required
- Xcode installed
- iOS Simulator

### For Android Development

- Android Studio installed
- Android SDK configured
- Android Emulator setup

---

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✅ Verification

After setup, verify everything works:

1. Start the app: `npm start`
2. Open on device or simulator
3. Generate a puzzle
4. View solution
5. Navigate between screens

If all steps work, you're ready to develop! 🎉

---

## 🆘 Need Help?

- Check [Expo Forums](https://forums.expo.dev/)
- Visit [React Native Community](https://reactnative.dev/community/overview)
- Search [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

---

**Happy Coding! 🚀**

