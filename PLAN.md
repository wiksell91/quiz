# Plan – Spel (musikquiz)

Vi bygger steg för steg. Varje fas blir en eller flera små PR:er som vi går igenom tillsammans.

## Fas 0 – Grund ✅ (pågår)
- Expo + React Native + TypeScript, Expo Router för navigation
- Tema (färger, typsnitt: Space Grotesk + Inter) och startskärm med spellägen
- Köra appen i Expo Go på telefonen

## Fas 1 – En telefon (utan Spotify)
- Låtdata: en lista med 100 standardlåtar (titel, artist, år) i en JSON-fil
- Spelflöde: slumpa låt → spela → BUZZ-knapp → visa svar → poäng
- Spelare och poängtavla (lokalt i appen)
- Inställningar: antal låtar, snippet-längd (upp till ~1 min), "gissa år"-variant
- Till en början spelar vi ljud från en testfil, så vi kan bygga flödet innan Spotify

## Fas 2 – Spotify (värden har Premium)
- Inloggning med Spotify (OAuth) och uppspelning på värdens enhet
- Spela snippet, pausa vid buzz, spela upp igen efter svaret
- Obs: Spotify-appar startar i "development mode" med begränsat antal användare – ansök om utökad åtkomst innan lansering

## Fas 3 – Flera telefoner (rum)
- Supabase Realtime: värden skapar ett rum med kod, spelarna går med
- Läge 1: svarsformulär i varje mobil
- Läge 2: turordning + "satsa mot" (max 3 per spel, +/- poäng)
- Läge 3: som läge 2 men med sidofrågor

## Fas 4 – TV-läge
- Webbversion av appen som visar låt, svar och animerad poängtavla på storbildsskärm
- Kopplas till samma rum som telefonerna

## Fas 5 – Polish
- Animationer (vinylskiva, poängtavla), ljud och haptik
- Röstigenkänning för svar
- Ikon, splash, onboarding

## Fas 6 – Butik och paket
- Gratis grundspel ingår
- Kategoripaket (~100 låtar): ca 25 kr, avancerade med sidofrågor 35–45 kr
- Köp i appen (App Store / Google Play), enskild firma

## Senare fas – Eget spel (custom)
- Spelarna sätter ihop ett eget spel (~35 kr), ev. gratisnivå med ~20 låtar
- Inte nu – vi tar det när grundspelet sitter
