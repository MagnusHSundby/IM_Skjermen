# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Branches

- `main` — original zero-build vanilla JS/HTML/CSS app
- `vue` — rewrite in Vue 3 + TypeScript + Vite (Composition API, `<script setup>`)

## Commands (vue branch)

```sh
npm install          # install dependencies
npm run dev          # dev server at http://localhost:5173
npm run build        # type-check (vue-tsc) then bundle to dist/
npm run preview      # preview the production build locally
```

The app requires network access to reach `https://api.entur.io` — CORS is handled by the API itself.

## Architecture

Single-page real-time bus departure board ("Infoskjerm" = info screen) for the **Jakob Kirke** bus stop (Entur stop ID `NSR:StopPlace:6435`) in Oslo.

### Source layout

- `src/types/entur.ts` — TypeScript interfaces for the Entur GraphQL API response (`EnturResponse`, `StopPlace`, `EstimatedCall`)
- `src/utils/formatTime.ts` — `formatDepartureTime(date)` pure function
- `src/composables/useDepartures.ts` — all data-fetching logic; exports `{ sentrum, otherWay, error }`
- `src/components/DepartureCard.vue` — single departure row (line badge + destination + time)
- `src/components/DepartureColumn.vue` — titled list of `DepartureCard`s
- `src/App.vue` — root: two columns wired to the composable
- `src/style.css` — global styles (Ruter red `#d6001c`, viewport-unit sizing, responsive breakpoints)

### Data flow

`useDepartures` owns all state:
1. `fetchDepartures()` POSTs a GraphQL query to Entur and stores raw `EstimatedCall[]` in a `ref`.
2. `sentrum` / `otherWay` are `computed` refs that filter by `destinationDisplay.frontText` and map to a typed `Departure` object.
3. A `renderTick` ref increments every **9 s** to force the computed values to re-evaluate (keeping relative times fresh without a re-fetch). Data is re-fetched every **30 s**.
4. Intervals are started in `onMounted` and cleared in `onUnmounted`.

### Direction routing

Destination names determine which column a departure appears in (hardcoded in `useDepartures.ts`):

- **Sentrum** (`sentrum`): `"Kværnerbyen"`, `"Ekeberg hageby"`
- **Other direction** (`otherWay`): `"Kjelsås stasjon"`, `"Tåsen"`

Departures whose `frontText` matches neither list are silently dropped. If new routes or terminus names are added at this stop, extend the `SENTRUM_DESTINATIONS` / `OTHER_DESTINATIONS` arrays in the composable.

### Departure time formatting (`formatDepartureTime`)

- `<= 0 min` → `"Nå"` (Now)
- `1–15 min` → `"X min"`
- `> 15 min` → wall-clock time (`HH:MM`)

### Path alias

`@/` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`).
