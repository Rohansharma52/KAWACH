# KAWACH 🛡️ — Women's Safety App (React Native)

A mobile safety app prototype: one tap sends an SOS text with your live Google Maps location to a trusted contact, with quick-call, fake-call and travel-mode screens.

> **Status:** early prototype (UI + core SOS flow). Built with React Native 0.84 and TypeScript.

## What works today

| Feature | How it works | File |
|---|---|---|
| **SOS trigger** | Vibrates the phone, asks for location permission, gets a high-accuracy GPS fix and opens the SMS app with a pre-filled message + Google Maps link for the first emergency contact | `src/utils/SOSManager.ts` |
| **Quick call / open map** | Opens the dialer (`tel:`) or Google Maps at the current coordinates | `src/utils/SOSManager.ts` |
| **Share location** | Builds a shareable Maps link from the current position | `src/utils/SOSManager.ts` |
| **App state** | Contacts, SOS message and voice keyword kept in a Zustand store | `src/store/useAppStore.ts` |
| **Screens** | Onboarding, login, profile setup, home, SOS active, live track, travel mode, fake call, proof locker, voice mode, settings (12 screens, React Navigation stack + bottom tabs) | `src/screens/` |

## Not built yet (honest list)

- **Voice-triggered SOS** — the Voice Mode screen is UI only; no speech recognition is wired up yet.
- **Multiple contacts at once** — Android does not allow silent SMS without the `SEND_SMS` permission, so the app opens the SMS app for the first contact only.
- **Background tracking / AI risk alerts** — planned.
- `@react-native-community/geolocation` is used in `SOSManager.ts` but is missing from `package.json`; run `npm i @react-native-community/geolocation` before building.

## Tech stack

React Native 0.84 · TypeScript · React Navigation 7 · Zustand · Jest

## Run it

```bash
cd KawachApp
npm install
npm i @react-native-community/geolocation
npm start          # Metro
npm run android    # in a second terminal (Android emulator or device)
```

Requires Node ≥ 22.11 and the React Native Android setup.

## Project structure

```
KawachApp/
  App.tsx
  src/
    screens/      12 app screens
    navigation/   stack + tab navigators
    utils/        SOSManager (location, SMS, call, maps)
    store/        Zustand store
    components/   shared UI
    theme/        colours and typography
```

## Roadmap

1. Real voice keyword detection (on-device speech recognition)
2. SMS to all contacts with `SEND_SMS` permission (Android)
3. Periodic location sharing during Travel Mode
4. Tests for `SOSManager`
