# 🧩 Sudoku Master - React Native Mobile App

A complete **Sudoku puzzle generator and solver** built with **React Native**, **TypeScript**, and **Expo**. All puzzle generation and solving happens locally on your device - no backend required!

![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.73-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue)
![Expo](https://img.shields.io/badge/Expo-50.0-000020)

---

## ✨ Features

- 🎯 **Three Difficulty Levels**: Easy, Medium, Hard
- 🧠 **Smart Generator**: Creates unique, solvable puzzles
- 💡 **Backtracking Solver**: Reveals solutions instantly
- 📱 **Native Mobile UI**: Beautiful, responsive design
- ⚡ **100% Local**: No internet required
- 🔢 **9×9 Grid**: Classic Sudoku with bold 3×3 borders
- 📊 **Live Stats**: Track difficulty and progress

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm start
```

3. **Run on your device:**

- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app
- **Web**: Press `w` (browser preview)

---

## 📱 Screens

### 1. Home Screen
- Select difficulty level
- Generate new puzzle
- View instructions

### 2. Game Screen
- Interactive 9×9 Sudoku grid
- Show/Hide solution
- Track progress
- Return to home

---

## 🧠 How It Works

### Puzzle Generation

1. **Create Solved Grid**: Fills a 9×9 grid using backtracking
2. **Remove Cells**: Based on difficulty:
   - Easy: ~35 cells removed (~40%)
   - Medium: ~45 cells removed (~55%)
   - Hard: ~57 cells removed (~70%)
3. **Validate Uniqueness**: Ensures exactly one solution

### Solving Algorithm

Uses **backtracking algorithm**:
1. Find empty cell
2. Try numbers 1-9
3. Check if valid (row, column, 3×3 box)
4. Recursively solve
5. Backtrack if stuck

---

## 📂 Project Structure

```
sudoku-mobile/
├── src/
│   ├── lib/
│   │   └── sudoku/
│   │       ├── generator.ts    # Puzzle generation logic
│   │       ├── solver.ts       # Backtracking solver
│   │       └── utils.ts        # Helper functions
│   ├── components/
│   │   ├── SudokuGrid.tsx      # 9×9 grid display
│   │   ├── DifficultySelector.tsx
│   │   └── PrimaryButton.tsx
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Main menu
│   │   └── GameScreen.tsx      # Puzzle display
│   └── types/
│       └── navigation.ts       # TypeScript types
├── App.tsx                     # App entry point
├── package.json
└── README.md
```

---

## 🛠️ Technologies

- **React Native** - Mobile app framework
- **TypeScript** - Type-safe development
- **Expo** - Development platform
- **React Navigation** - Screen navigation
- **Native Components** - TouchableOpacity, ScrollView, etc.

---

## 🎨 Design Features

- ✨ Modern gradient UI
- 🎯 Responsive layout
- 📊 Real-time statistics
- 🔵 Color-coded difficulty levels
- 💎 Smooth animations
- 📱 Mobile-first design

---

## 🧪 Testing

Run on different platforms:

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web Browser
npm run web
```

---

## 📦 Building for Production

### iOS

```bash
expo build:ios
```

### Android

```bash
expo build:android
```

Or use **EAS Build** for cloud-based builds:

```bash
eas build --platform all
```

---

## 🐛 Troubleshooting

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### Dependency Issues

```bash
rm -rf node_modules
npm install
```

### Expo CLI Not Found

```bash
npm install -g expo-cli
```

---

## 📝 License

MIT License - Feel free to use this project for learning or personal use.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

## 📧 Contact

Built with ❤️ using React Native + TypeScript

---

## 🎯 Future Enhancements

- [ ] Manual input mode (editable cells)
- [ ] Timer and scoring
- [ ] Daily challenges
- [ ] Hints system
- [ ] Dark mode
- [ ] Save/Load progress
- [ ] Leaderboards

---

**Enjoy solving puzzles! 🧩**

