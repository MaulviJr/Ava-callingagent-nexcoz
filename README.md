# Nexcoz — Ava Landing Page

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production-ready files will be in the `dist/` folder — this is what you
deploy to Vercel, Netlify, or any static host.

## Before you deploy — things to swap out

- `WHATSAPP_LINK` and `INSTAGRAM_LINK` at the top of `src/App.tsx` — replace
  with your real WhatsApp number / Instagram handle.
- The demo video iframe (Demo Video section) — currently points to a YouTube
  placeholder embed; swap in your real video.
- The FAQ answer for "How long does setup take?" and pricing — currently
  placeholder text.
- Phone mockup and dashboard screenshot placeholders — currently built with
  plain divs; swap in real images/screenshots when ready (see the `// SWAP:`
  comments in `src/App.tsx`).
- If you want to add a real logo, drop the image file into `src/assets/` and
  import it in `App.tsx` (see the NOTE comment near the top of the file).
