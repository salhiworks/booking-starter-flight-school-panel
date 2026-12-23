# Flight School Booking Website: "Panel" Starter

A finished booking website for a flight school or an instructor with one airplane, selling discovery flights and first lessons, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Cloudbase Flying**, a fictional flight school in Boulder, Colorado (America/Denver, USD, en-US).

A website that starts in the left seat of a small airplane. The view over the nose fills the screen, and the instrument panel under it is real: four gauges show the length, the price, the next free start and the opening hours of whichever flight is switched on. Further down, scrolling flies a first hour along its height line while the sky darkens, the flights lie in a rack like the strips in a control tower, and a weather report is explained group by group.

- **First screen**: the view at sunrise with the headline in the sky, and four instruments drawn from your own services, prices, calendar and hours. Switch a flight on and the hands move to it.
- **Your first hour**: a height line from the hangar to the ridge and back. Scroll it, or fly it with the slider or the arrow keys.
- **Flights and prices**: every flight as a strip in a rack, with its minutes, its price and Book.
- **Two seats**: what the visitor does and what the instructor does, under the seat each of them sits in.
- **Weather**: a real-looking airport report read in plain words, and what happens to a booking when the answer is no.
- **Online booking**: One booking is one airplane, one instructor and one person at the controls. It arrives as a request, because you look at the airplane and the forecast before you confirm. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: flights, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Deep blue sky, panel grey with crackle paint, white, and one signal orange that belongs to Book. B612, a typeface drawn for cockpit screens, with Saira Condensed for large figures. Photographs at dawn and dusk.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no licence, certificate, approval, insurance, safety record, fleet, awards or years of flying, and it promises nothing about safety. Add what your aviation authority and your insurer require you to show, in your own words, before you publish.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Discovery Flight | 60 min | 30 min | $189 |
| Sunrise Flight | 75 min | 30 min | $239 |
| Mountain Edge Flight | 90 min | 30 min | $289 |
| First Training Lesson | 120 min | 30 min | $329 |
| Ground Briefing | 45 min | 15 min | $60 |

Hours: Tuesday 07:00–17:00 · Wednesday 07:00–17:00 · Thursday 07:00–17:00 · Friday 07:00–17:00 · Saturday 06:30–17:00 · Sunday 06:30–13:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5422
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
