# BreatheFree

A private, offline-first mobile app to help you quit smoking — track cigarettes avoided, money saved (₪), and real health recovery milestones, with in-the-moment support when a craving hits.

Built with [Expo](https://expo.dev) / React Native. All data stays on your device — no accounts, no backend, no analytics.

## Features

- **Home dashboard** — live smoke-free timer, cigarettes avoided, money saved, a daily motivational quote, and quick access to craving support.
- **Health recovery timeline** — a real, medically-grounded milestone timeline (20 minutes → 15 years) showing what's actually happening in your body as you stay smoke-free, plus a "today's focus" callout.
- **Craving support** — pick what's triggering the urge (stress, social, after a meal, driving, boredom, coffee, work break) and get a tailored coping script, a guided 4-7-8 breathing exercise, and a craving-intervention popup for in-the-moment help.
- **Progress & insights** — resisted-craving rate, streaks, most common triggers/times, and a full craving log.
- **Onboarding** — captures your quit date, cigarettes/day, pack size, and price per pack (₪) to power accurate stats.
- **Light/dark theme** — follows your system setting, or override it in-app (Settings → Appearance).
- **Fully private** — everything is stored locally on-device via AsyncStorage. Nothing leaves your phone.

## Tech stack

- [Expo](https://expo.dev) (SDK 54) + [Expo Router](https://docs.expo.dev/router/introduction/) for navigation
- React Native, TypeScript
- `@react-native-async-storage/async-storage` for local persistence
- `react-native-svg` for the circular progress ring
- Plus Jakarta Sans + Be Vietnam Pro (via `@expo-google-fonts`)

## Getting started

### Prerequisites

- Node.js
- [Expo Go](https://expo.dev/go) on your phone (iOS/Android), or an iOS/Android simulator

### Install & run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `i` / `a` in the terminal to launch a simulator.

### Type-check

```bash
npx tsc --noEmit
```

## Project structure

```
app/                     # Expo Router screens
  onboarding.tsx          # Quit-profile setup (name, quit date, cigs/day, price)
  settings.tsx             # Edit profile, appearance, reset data
  (tabs)/
    index.tsx               # Home
    health.tsx                # Health recovery timeline
    craving.tsx                # Craving support flow
    stats.tsx                   # Progress & insights

src/
  components/             # Shared UI (stat cards, breathing exercise, milestone list, ...)
  context/                # QuitProfile + theme-preference React contexts
  hooks/                   # useElapsedBreakdown
  lib/                      # Calculations, milestone data, coping scripts, storage
  types.ts                    # Shared TypeScript types

constants/                # Design tokens (colors, typography)
```

## Design

The visual design ("Serene Breath") was created in Google Stitch and implemented pixel-for-pixel in React Native, including its color system, typography scale, and component patterns.

## Privacy

BreatheFree has no backend, no accounts, and no analytics. Your quit date, habits, and craving log are stored only on your device (`AsyncStorage`) and are never transmitted anywhere. Resetting data in Settings permanently deletes it from the device.

## License

MIT
