# Ibise — Landing Page

Marketing landing page + waitlist for **Ibise**, a job platform connecting young Nigerians
(students, NYSC corps members, fresh graduates) to verified employers near them.

Built with **React 19 + Vite**, **Tailwind CSS v4**, and **AOS** (Animate On Scroll) for
scroll-triggered animations. All illustrations (phone mockup, blobs, icons) are hand-built
with CSS/SVG/`react-icons` — no external image assets are required to run it.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Wiring the waitlist to Supabase

The form in [src/hooks/useWaitlist.js](src/hooks/useWaitlist.js) works out of the box by
saving signups to `localStorage` (so you can fully test it with no backend). To collect
real emails in Supabase:

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL editor, run:
   ```sql
   create table waitlist_signups (
     id uuid primary key default gen_random_uuid(),
     email text not null unique,
     role text,
     source text,
     created_at timestamptz not null default now()
   );

   alter table waitlist_signups enable row level security;

   create policy "Allow public inserts"
     on waitlist_signups for insert
     to anon
     with check (true);
   ```
   RLS is left enabled with **no** select/update/delete policy for `anon` — the public
   anon key can only insert rows, never read or change existing ones. View signups
   yourself in the Supabase Table Editor (that's your admin panel for now).
3. In Project Settings → API, copy the **Project URL** and **anon public** key.
4. Create a `.env` file and fill them in:
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=xxxxx
   ```

No other code changes are needed. When you're ready for a real admin panel, build it as
a separate authenticated app/route that reads with the **service role** key server-side —
never expose that key in this frontend.

## Project structure

```
src/
  components/      Navbar, Hero, Features, HowItWorks, ForEmployers,
                    Problem, Mission, Waitlist, FAQ, Footer, PhoneMockup,
                    Button, WaitlistForm
  illustrations/    Decorative blob/grain/dashed-path SVG+CSS illustrations
  hooks/            useWaitlist — form submit + storage logic
  index.css         Design tokens (@theme), fonts, custom animation utilities
```

## Design tokens

Colors, fonts and shadows are defined once in [src/index.css](src/index.css) under the
`@theme` block (Tailwind v4's CSS-first config) — e.g. `--color-leaf`, `--color-lime`,
`--color-gold`, `--color-ink`, `--color-paper`, `--font-display`. Change them there to
re-theme the whole site.

## Optional assets to elevate the design further

Everything currently renders with zero external assets (pure CSS/SVG), but swapping in the
following would take it further:

| Asset | Where it's used | Suggested spec |
|---|---|---|
| Real app screenshots | Replace the CSS phone mockup screen in `PhoneMockup.jsx` | PNG, 1080×2340px (9:19.5), of actual app UI |
| Custom illustration / hero graphic | Behind or beside the phone in `Hero.jsx` | SVG, transparent background, brand colors |
| Logo (final wordmark + icon) | `Navbar.jsx`, `Footer.jsx`, `favicon.svg` | SVG, works at 24px and 512px |
| OG / social share image | `index.html` (`og:image`) referenced as `/og-image.jpg` | JPG/PNG, 1200×630px |
| Employer logos (once you have real, consented partners) | A trust strip under the hero | SVG/PNG, monochrome versions preferred |
| Short product demo video or Lottie animation | Hero or "How it works" | MP4/WebM or `.json` Lottie file |
| Team/community photos | Testimonials or "why it exists" section | JPG, consistent aspect ratio |

None of these are required to ship — the page works fully without them.
