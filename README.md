# Alyssa Moore — Hair Giveaway Flyer

A printable one-page giveaway flyer built with React + Vite.

## Setup

```bash
npm install
npm run dev
```

## Add Photos

1. Convert `.heic` photos to `.jpg` (Preview → Export on Mac)
2. Drop them in the `public/` folder
3. Open `src/HairGiveaway.jsx` and set the paths:
   ```js
   const PHOTO_1 = '/photo1.jpg';
   const PHOTO_2 = '/photo2.jpg';
   ```

## Print

Open the local dev site, fill in the drawing date, then **Ctrl/Cmd + P** to print or save as PDF.

## Deploy

Push to GitHub and import the repo into [Vercel](https://vercel.com) — it auto-detects Vite.
