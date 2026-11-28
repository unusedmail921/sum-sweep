# Sum Sweep

A complete, production-quality, 100% offline daily math puzzle game built with Expo (React Native) and TypeScript.

---

## 🎮 Game Concept & Rules

Sum Sweep is a daily logic and arithmetic puzzle played on a **5x5 grid** of digits (1–9).

- **Objective**: Select cells in the grid such that the selected digits in each row and column sum up to the targets indicated on the edges.
- **Checks**: You have **6 validation checks** per puzzle.
- **Edge Targets**:
  - Targets turn **Green with a ✓** when your running sum matches the target.
  - Targets turn **Red with a ✗** when incorrect.
- **Daily Determinism**: Every player gets the exact same puzzle on any given calendar day, deterministically generated via a date hash and PRNG (`mulberry32`).
- **Offline & Private**: Zero network requests, zero tracking, zero ads. Fully playable in airplane mode.

---

## ✨ Features

- **Daily Puzzle & Midnight Rollover**: Automatically resets at local midnight with streak protection and countdown timer.
- **Streak & Stats Tracking**: Persisted locally via AsyncStorage. Tracks current streak, max streak, games played, win rate, and guess distribution histogram.
- **Wordle-Style Share**: Generates spoiler-free emoji share grids (e.g. `Sum Sweep #12 3/6 🟩🟥`) via native share sheet.
- **High Accessibility**: High-contrast indicators (green/red + checkmark/cross), touch targets $\ge 48\text{dp}$, and system/light/dark theme support.
- **Haptics & Sound**: Haptic feedback on tap/check/win/loss and synthesized offline PCM/WAV sound effects.
- **Solution Reveal**: On loss, the board reveals the true winning configuration in purple.

---

## 🛠️ Project Structure

```
├── game/             # Pure game logic (PRNG, generator, checker, zero React dependencies)
├── screens/          # GameScreen and main UI orchestrator
├── components/       # UI components (GameBoard, Header, Modals, ActionButtons)
├── storage/          # Local persistence, stats, settings, streak tracking
├── theme/            # Design tokens, colors (light/dark), layout constants
├── utils/            # Audio synthesizer, haptics, date helpers, share formatting
└── __tests__/        # 100% coverage unit test suite (Jest + ts-jest)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or bun

### Installation
```bash
npm install
```

### Run Tests & Verification
```bash
npm test            # Run all 44 unit tests
npm run typecheck   # TypeScript typechecking
npm run lint        # Code style linting
```

### Start Development Server
```bash
npx expo start
```

### Build Android APK
```bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```
