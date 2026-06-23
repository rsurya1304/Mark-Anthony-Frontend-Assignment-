# The Super App

Frontend challenge submission for Mark Anthony. The app combines registration,
category onboarding, a personalized dashboard, weather, news, notes, countdown
timer, and entertainment discovery.

## Features

- Validated registration form for name, username, email, and mobile number.
- Category onboarding with a minimum 3-category gate.
- Protected routes for onboarding, dashboard, and movies.
- Zustand state management with browser persistence.
- Live weather via Open-Meteo with geolocation fallback to New Delhi.
- Latest news feed via Spaceflight News API, auto-changing every 2 seconds.
- Notes widget with add, edit, delete, clear, and localStorage persistence.
- Countdown timer with custom hours, minutes, seconds, start, pause, and reset.
- Movie discovery grouped by selected categories.
- OMDB integration when an API key is provided, with curated fallback data.
- Responsive handcrafted CSS with hover animations and modal details.

## Tech Stack

- React
- Vite
- React Router
- Zustand
- Axios
- Lucide React icons
- Handwritten CSS, no pre-built UI/component library

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Optional Environment Variable

The app works without keys because weather/news use public no-key APIs and
movies have a curated fallback. Add OMDB for live movie search:

```bash
VITE_OMDB_API_KEY=your_omdb_key_here
```

For Vercel, add the same variable under Project Settings > Environment
Variables, then redeploy.

## Routes

- `/` - Registration
- `/categories` - Entertainment onboarding
- `/dashboard` - Super Dashboard
- `/movies` - Entertainment Discovery

## Deployment

This Vite app can be deployed on Vercel with:

```bash
npm run build
vercel --prod
```

Build output directory: `dist`.
