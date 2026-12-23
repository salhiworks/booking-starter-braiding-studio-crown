# Braiding Studio Booking Website: "Crown" Starter

A finished booking website for a braider or loctician who works in one chair, one client at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Adé Braiding House**, a fictional one-chair braiding studio in Atlanta (America/New_York, USD, en-US).

A braiding studio seen the way braids deserve to be seen: from behind and from above, where the parts are. Three portraits fill the first screen with one word standing behind the heads. Below, every style is a band of wall drawn to scale, so a seven-hour set is three and a half times as tall as cornrows, and a braid grows down the side of the page as the hours pass. It answers what clients ask first: how long, how much, how to come prepared.

- **First screen**: three full-height portraits with no gaps and one word across all of them, half hidden by the hair. On phones it is one portrait, with the other two a swipe away.
- **Styles to scale**: one band per service, as tall as its hours, with its picture, starting price and Book. A braid plaits itself down the edge as you scroll.
- **The length guide**: four marks on one figure. Choose shoulder, mid-back, waist or hip, the braids in the picture end there, and the length goes into the booking as a note.
- **The day, house rules and after care**: how to arrive, what the studio asks, and how to look after the hair at night.
- **Booking**: a full-screen window with the styles as colored walls and the hours in large numerals. Only starts with enough hours left are offered, and every booking begins as a request.
- **Online booking**: One booking is one style for one client, in one chair with one braider. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: appointments, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Ochre, espresso, cream and brick, used as whole plaster walls. Rozha One for headlines and giant numerals, Outfit for reading. The photographs are natural light portraits made against the same walls, mostly from behind, so each picture runs into its band without a frame.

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

**Nothing is invented.** The page claims no licence, certificates, awards, years of experience or number of clients. If your state asks for a license to braid and you hold one, say so in your own words.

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
| Knotless Braids, Medium | 330 min | 30 min | from $260 |
| Knotless Braids, Small | 420 min | 30 min | from $340 |
| Cornrows | 120 min | 15 min | from $90 |
| Senegalese Twists | 300 min | 30 min | from $230 |
| Loc Retwist & Style | 120 min | 15 min | from $110 |
| Kids’ Braids | 150 min | 15 min | from $95 |
| Braid Consultation | 20 min | 10 min | free |

Hours: Tuesday 08:00–18:00 · Wednesday 08:00–18:00 · Thursday 08:00–18:00 · Friday 08:00–18:00 · Saturday 07:00–17:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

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
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5415
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
