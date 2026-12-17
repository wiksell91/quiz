# Spel – musikquiz

Expo-app (React Native + TypeScript). Se [PLAN.md](PLAN.md) för planen.

## Kom igång

1. Installera [Node.js](https://nodejs.org) (LTS) och appen **Expo Go** på telefonen.
2. I projektmappen:
   ```bash
   npm install
   npx expo start
   ```
3. Skanna QR-koden: med kameran på iPhone, eller inifrån Expo Go på Android.
   Telefonen och datorn måste vara på samma wifi. Funkar det inte, prova `npx expo start --tunnel`.

## Var ligger vad?

- `src/app/` – skärmar. Varje fil är en skärm (Expo Router), `_layout.tsx` styr navigationen.
- `src/components/` – återanvändbara delar (kort, bakgrund).
- `src/theme.ts` – färger och typsnitt.

Typkontroll: `npm run typecheck`
