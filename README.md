# Novexa Global - Website (Next.js 15)

Production-grade multi-page marketing site. The Three.js globe lives **only** in the homepage hero - every other page is pure DOM + Framer Motion for fast loads.

## Stack
Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · React Three Fiber

## Setup
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```
Node 18.18+ required (Node 20+ recommended).

## Pages
| Route | File |
|---|---|
| `/` | `app/page.tsx` |
| `/about` | `app/about/page.tsx` |
| `/services` | `app/services/page.tsx` |
| `/industries` | `app/industries/page.tsx` |
| `/case-studies` | `app/case-studies/page.tsx` |
| `/contact` | `app/contact/page.tsx` |
| `/sitemap.xml` | `app/sitemap.ts` |
| `/robots.txt` | `app/robots.ts` |
| `404` | `app/not-found.tsx` |

## Components
```
components/
  hero/           Globe.tsx · Hero.tsx
  layout/         Navbar.tsx · PageHero.tsx · Footer.tsx · FloatingWhatsApp.tsx
  sections/       Services.tsx · Process.tsx · About.tsx · ContactCTA.tsx
                  AboutBody.tsx · ServicesBody.tsx · IndustryTabs.tsx
                  CaseStudiesBody.tsx · ContactBody.tsx
  ui/             button.tsx · Magnetic.tsx
lib/utils.ts
```

## Before launch - replace these placeholders
- **WhatsApp number** `910000000000` → in `ContactCTA.tsx`, `ContactBody.tsx`, `FloatingWhatsApp.tsx`
- **Email / phone** → in `ContactBody.tsx`
- **Office address + Google Maps** → in `ContactBody.tsx` (`MAP_SRC` query string)
- **Trust numbers** (18+, 200+, 98%, ₹420 Cr, 340+ etc.) → `Hero.tsx`, `Globe.tsx`, `AboutBody.tsx`
- **Leadership names/photos** → `AboutBody.tsx`
- **Case study metrics** → `CaseStudiesBody.tsx`

## Connect the contact form to the backend
The form in `ContactBody.tsx` has a `submit()` function with the `fetch()` call commented out.
Point it at the FastAPI `/api/v1/leads` endpoint (deployed on Railway/Render/Fly):
```ts
await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
```
Set `NEXT_PUBLIC_API_URL=https://your-api.railway.app` in `.env.local`.

## Add more shadcn components
```bash
npx shadcn@latest add dialog accordion sheet tabs
```
`components.json` is preconfigured for App Router + Tailwind v4.

## Notes
- Interior pages use `<PageHero>` (dark navy band) so the transparent Navbar stays readable.
- Each page exports `metadata` (title, description) for SEO.
- `sitemap.ts` covers all routes including service/industry sub-pages.
- `not-found.tsx` is a styled on-brand 404.


currently version 3 is running

git push --set-upstream origin backup/pre-homepage-restructure
