# DONDO TRANSPORTERS Website – Build & Deployment Guide

## Production Build

```bash
npm install
npm run build
```

This generates the optimized static bundle in `dist/` (including `dist/assets/aistudio/`).

## Running the Full-Stack Server (Website + Travel Assistant API)

Set the environment variable in your hosting provider:

```env
GEMINI_API_KEY=your_gemini_api_key
NODE_ENV=production
PORT=3000
```

Start the production server:

```bash
npm start
```

This runs `node server.ts`, serving `dist/` and the `/api/assistant/chat` endpoint on port `3000` (or `$PORT`).

## Static Hosting Option

If deploying solely as a static site (for example to Cloudflare Pages, Netlify, or Vercel static output), deploy the `dist/` directory built by `npm run build`. Note that the AI Travel Assistant requires the Node/Express server endpoint (`/api/assistant/chat`) with `GEMINI_API_KEY` configured server-side; all website sections, interactive route map, vehicle lightbox, administrator Call/WhatsApp links, and direct Android APK downloads (`DONDO_TRANSPORTER_v1.2.0_v5.apk`) work in static hosting without a backend.

## Remaining Asset Drop-In Notes

Only one image attachment (`UA 146EF` rear view) was present in `/public/assets/aistudio/` during generation. To add the remaining six fleet photographs (`UA 047CJ` front/rear/road, `UA 146EF` front, `UBS 141D` front, two-vehicle fleet showcase) and the official logo artwork:
1. Place the image files in `/public/assets/aistudio/`.
2. Reference their paths in `src/data/dondoData.ts` (`FLEET_VEHICLES`) and `src/components/DondoLogo.tsx`.
3. Rebuild with `npm run build`.
