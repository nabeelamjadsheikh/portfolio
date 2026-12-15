# Nabeel Ahmad: portfolio

Personal portfolio of Nabeel Ahmad, Full Stack Software Engineer based in Lahore, Pakistan.
Live at [nabeelahmad.vercel.app](https://nabeelahmad.vercel.app).

A single dark page with a live HUD strip, a project console with autoplay, a changelog-style
experience section and the full skills stack, plus a `/resume` page that shows the PDF in the browser.

## Stack

- Next.js 13 (App Router) with static export (`output: 'export'`)
- React 18, TypeScript, Tailwind CSS 3
- Framer Motion for counters and reduced-motion handling, CSS Modules for the page design
- Self-hosted variable fonts (Archivo, Instrument Sans, JetBrains Mono), so builds never reach out to Google Fonts

## Getting started

Requires Node 22.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export
```

## Where things live

| Path | What it holds |
|---|---|
| `lib/content.ts` | All site content: profile, bio, experience, projects, skills, metrics, education |
| `app/page.tsx` | The home page |
| `app/resume/page.tsx` | The resume viewer |
| `components/portfolio/` | Page components and their CSS Modules (HUD, project console, scroll reveals) |
| `app/layout.tsx` | Fonts, metadata and structured data |
| `public/nabeel-full-stack-engineer-cv.pdf` | The resume PDF, used by the viewer and the download buttons |
| `public/projects/` | Project screenshots |
| `public/sitemap.xml`, `public/robots.txt` | SEO files |

## Updating content

Edit `lib/content.ts` and replace the PDF in `public/` when the resume changes. Keep the
file name, since the site links to it directly.

## Motion

Animations use transform and opacity only, with a reduced-motion fallback for each one.
Scroll reveals never hide content that is already on screen, or any content when JavaScript
is off.

## Deployment

The site is a static export, deployed on Vercel.
