<div align="center">

<img src="assets/banner.png" alt="Wanderlust009 Banner" width="100%">

# 🌍 Wanderlust009

### Discover • Explore • Experience

*A modern and responsive travel & tourism website designed to help travelers discover breathtaking destinations, plan memorable journeys, and explore the world through an intuitive user experience.*

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge"/>
  <img src="https://img.shields.io/github/last-commit/Rifat-009/wanderlust009?style=for-the-badge"/>
</p>

</div>

---

# ✨ Overview

**Wanderlust009** is a modern travel and tourism website that provides users with an engaging platform to discover beautiful destinations, browse travel packages, and explore unforgettable adventures.

Built using modern front-end technologies, the project focuses on responsive design, clean layouts, smooth user interactions, and an enjoyable browsing experience across all devices.

---

# 🚀 Features

- 🌎 Explore Popular Destinations
- ✈️ Travel Package Showcase
- 🏨 Hotel & Accommodation Sections
- 📍 Destination Details
- 🖼️ Beautiful Image Gallery
- 🔍 Search-Friendly Layout
- 📱 Fully Responsive Design
- ⚡ Smooth Animations
- 🎨 Modern User Interface
- 💻 Cross-Browser Compatibility


## Key Features

- Multi-mode booking search for hotels, flights, tours, and buses
- Bangladesh-focused destination inventory with premium hotels, routes, tours, and coach options
- Interactive destination map and visual destination browsing
- Booking modal and trip timeline for simulated reservations
- AI Odyssey Planner powered by Google Gemini through a server-side API endpoint
- Pre-curated itinerary fallbacks when the Gemini API key is unavailable
- Live weather data from Open-Meteo
- Live EUR exchange rate updates from Frankfurter with USD, EUR, and BDT pricing display
- Reviews drawer, lightbox gallery, loyalty bar, and notification alerts
- Responsive UI built with React, Tailwind CSS, Motion, and Lucide icons

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS 4
- **Animation:** Motion
- **Icons:** Lucide React
- **Server:** Express
- **AI:** Google Gemini via `@google/genai`
- **Build tooling:** Vite and esbuild
- **Deployment:** Netlify

## Project Structure

```text
.
├── src/
│   ├── components/        # Booking, map, AI advisor, gallery, and travel UI components
│   ├── data/              # Static destination, hotel, flight, tour, and bus inventory
│   ├── lib/               # Client-side API helpers for weather and currency data
│   ├── App.tsx            # Main application shell and state orchestration
│   ├── main.tsx           # React entry point
│   ├── index.css          # Global styles and Tailwind imports
│   └── types.ts           # Shared TypeScript interfaces
├── server.ts              # Express server and Gemini itinerary API
├── index.html             # Vite HTML entry
├── vite.config.ts         # Vite, React, Tailwind, and alias configuration
├── netlify.toml           # Netlify build and publish configuration
└── package.json           # Scripts and dependencies
```

## Prerequisites

- Node.js 22 or later
- npm
- Optional: a Gemini API key for live AI itinerary generation

## Environment Variables

Create a local `.env` file when running the server locally:

```bash
GEMINI_API_KEY=your_gemini_api_key
```

`GEMINI_API_KEY` is optional. If it is not provided, the AI itinerary endpoint returns curated fallback itineraries so the experience remains functional.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

The Express server runs on port `3000` and uses Vite middleware during development.

## Available Scripts

```bash
npm run dev
```

Starts the Express server with Vite middleware for local development.

```bash
npm run build
```

Builds the Vite frontend and bundles the Express server into `dist/server.cjs`.

```bash
npm run start
```

Runs the bundled production server from `dist/server.cjs`.

```bash
npm run lint
```

Runs TypeScript validation with `tsc --noEmit`.

```bash
npm run clean
```

Removes generated build output.

## API Endpoints

### `POST /api/gemini/curate`

Generates a structured travel itinerary from user preferences.

Request body:

```json
{
  "destination": "Bangladesh (Cox's Bazar, Sajek, Sylhet)",
  "days": 3,
  "budget": "moderate",
  "style": "relaxation",
  "notes": "Quiet local meals, beach views, and cultural stops."
}
```

Response shape:

```json
{
  "data": {
    "title": "Golden Trails of Bangladesh",
    "summary": "A curated overview of the trip.",
    "estimatedCost": "$150 - $350 USD total",
    "highlights": [],
    "days": [],
    "hotelSuggestions": [],
    "tips": []
  },
  "source": "gemini"
}
```

When Gemini is unavailable, the endpoint responds with fallback itinerary content and a fallback source value.

## External Data Sources

- **Open-Meteo:** live current weather and five-day forecast data
- **Frankfurter:** live EUR exchange rate data
- **Unsplash images:** remote destination and property photography used by the static inventory
- **Google Gemini:** server-side itinerary generation when configured

## Netlify Deployment

Netlify is configured in `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Add `GEMINI_API_KEY` in the Netlify site environment variables if live AI itinerary generation is required in production. Without it, the deployed app still serves the fallback itinerary experience.

## Maintenance Notes

- Add or update travel inventory in `src/data/destinations.ts`.
- Keep shared data contracts in `src/types.ts` aligned with new inventory fields.
- Route AI itinerary changes through `server.ts` so API credentials remain server-side.
- Avoid placing secrets in client-side code or committed files.
- The app currently uses in-memory UI state for simulated bookings and notifications; persistent booking storage would require adding a database-backed API.
