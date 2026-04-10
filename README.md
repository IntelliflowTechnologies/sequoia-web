# Sequoia Landscape Solutions — Website

Bespoke landscape design studio website built with Next.js 16, Tailwind CSS v4, and GSAP.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.2 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 (`@theme inline` directive) |
| Animations | GSAP 3 + ScrollTrigger, Lenis smooth scroll |
| Fonts | Cormorant Garamond + DM Sans (next/font/google) |
| Icons | Inline SVG only |
| Language | TypeScript strict mode |

## Getting Started

```bash
cp env.example .env.local   # copy and fill in your env vars
npm install
npm run dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/contact/        # Contact form route handler
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── portfolio/[slug]/   # Dynamic project detail pages
│   ├── services/[slug]/    # Dynamic service detail pages
│   ├── sitemap.ts          # Auto-generated sitemap
│   ├── robots.ts           # robots.txt
│   ├── globals.css         # Design tokens + Tailwind v4 theme
│   └── layout.tsx          # Root layout (fonts, SEO, providers)
├── components/
│   ├── home/               # Homepage sections
│   ├── about/              # About page sections
│   ├── services/           # Services sections
│   ├── portfolio/          # Portfolio sections
│   ├── contact/            # Contact sections
│   ├── layout/             # Navbar, Footer, SmoothScrollProvider
│   ├── shared/             # CTASection, JsonLd
│   └── ui/                 # LoadingScreen, CustomCursor, ScrollProgress, PageTransition, BotanicalCard
├── lib/
│   ├── data.ts             # All site content (services, projects, testimonials…)
│   └── utils.ts            # cn() helper
└── types/
    └── index.ts            # TypeScript interfaces
```

## Content Management

All site content lives in `src/lib/data.ts`. Edit this file to update:
- Services (6 entries) — `services[]`
- Portfolio projects (8 entries) — `portfolioProjects[]`
- Testimonials (5 entries) — `testimonials[]`
- Stats, process steps, values
- Site config (phone, email, address, social links)

## Contact Form

The form POSTs JSON to `/api/contact`. It currently logs submissions to the console.
To enable email delivery, open `src/app/api/contact/route.ts` and follow the inline instructions for **Resend** or **Nodemailer**.

## Deployment

```bash
npm run build   # production build (25 static + 1 dynamic route)
```

Deploy to **Vercel** by importing the repo — zero config required.
Set environment variables from `env.example` in the Vercel dashboard.

## Design System

Color palette (defined in `globals.css`):

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#0d150d` | Dark text, hero backgrounds |
| `--color-forest` | `#1a2e1a` | Section backgrounds |
| `--color-sage` | `#4d6e44` | Brand green, accents |
| `--color-gold` | `#d4af37` | Gold accents, CTA highlights |
| `--color-cream` | `#faf7f2` | Light page background |
| `--color-ivory` | `#f5f0e6` | Light text on dark |

Typography classes: `.heading-display`, `.heading-xl/lg/md/sm`, `.label-text`, `.body-lg/base/sm`
