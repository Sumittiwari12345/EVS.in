# EVS Website

Production-ready corporate website for **EVS (Essential Vriddhi Security Services (OPC) Private Limited)**.

## Architecture

| Layer | Technology | Notes |
|-------|------------|--------|
| **Frontend** | React 19 + Vite + TypeScript + Tailwind | Static SPA in `dist/` after build |
| **Contact form** | [FormSubmit.co](https://formsubmit.co) | No separate server — emails go to `evs.securityservices@gmail.com` |
| **Images** | Local files in `public/images/` | Work offline; no CDN required |

There is **no Node/backend API** in this repo. The site is a static frontend suitable for Vercel, Netlify, or any static host.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production build & test

```bash
npm run deploy:check
```

This runs lint + build. Then preview the production build:

```bash
npm start
```

Open [http://localhost:4173](http://localhost:4173).

## Deploy

### Option A — Vercel (recommended)

1. Push this folder to GitHub.
2. Import project at [vercel.com](https://vercel.com).
3. Framework: **Vite** — build: `npm run build`, output: `dist`.
4. Deploy. `vercel.json` handles client-side routes.

### Option B — Netlify

1. Connect repo or drag-and-drop the `dist` folder after `npm run build`.
2. `netlify.toml` is included (build + SPA redirects).

### Option C — Any static host

1. Run `npm run build`.
2. Upload everything inside **`dist/`** to your host.
3. Configure **SPA fallback**: all routes → `index.html`.

## Environment variables (optional)

Copy `.env.example` to `.env` if needed:

```env
VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/evs.securityservices@gmail.com
```

## Contact form (first-time setup)

1. Submit a test message on the live site.
2. Check **evs.securityservices@gmail.com** (and spam).
3. Click **Activate** in the FormSubmit email once.

## Customize content

- Company info: `src/data/site.ts`
- Images: `public/images/` and `src/data/images.ts`
- Navigation: `src/data/navigation.ts`
- Leadership: `src/pages/AboutPage.tsx`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home |
| `/about` | About, leadership, corporate |
| `/services` | Security, IFM, e-surveillance |
| `/industries` | Industry sectors |
| `/career` | Careers |
| `/contact` | Contact form |
