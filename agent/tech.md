# Technical details

## Stack

- Vite 5 + React 18 + TypeScript (SWC plugin `@vitejs/plugin-react-swc`)
- Tailwind CSS 3 with shadcn/ui primitives in `src/components/ui/` (mostly unused, generated)
- `lucide-react` for icons
- `country-flag-icons` for SVG country flags (emoji flags render as letters on Windows, so never use them)
- `react-router-dom` (only `/` and a 404 page)
- Vitest + Testing Library (`src/test/`)
- Path alias: `@` points to `src/`

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` / `make start` | Dev server on port 8080 |
| `npm run build` | Production build to `dist/` (not committed) |
| `npm run lint` | ESLint (pre-existing errors exist in `src/components/ui/`; ignore them) |
| `npm test` | Vitest |
| `npx tsc -p tsconfig.app.json --noEmit` | Type-check |

### Known setup issue (Windows)

`npm install` can skip native optional binaries, so the build fails with `Cannot find module @rollup/rollup-win32-x64-msvc` (or the `@swc/core` / `esbuild` equivalents). Fix without touching the lockfile:

```powershell
$sv = (Get-Content node_modules\@swc\core\package.json | ConvertFrom-Json).version
$rv = (Get-Content node_modules\rollup\package.json | ConvertFrom-Json).version
$ev = (Get-Content node_modules\esbuild\package.json | ConvertFrom-Json).version
npm install --no-save "@swc/core-win32-x64-msvc@$sv" "@rollup/rollup-win32-x64-msvc@$rv" "@esbuild/win32-x64@$ev"
```

## Structure

```
index.html                 Title, meta description, Open Graph tags
public/
  team/*.jpg               Team photos (CTO.jpg is Shahadat Nayem, now CEO)
  land/lease-land.jpg      Portugal lease land photo
src/
  App.tsx                  Providers + router
  pages/Index.tsx          Assembles the landing page sections (order below)
  contexts/LanguageContext.tsx   lang state ('bn' default), toggleLang, t(bn, en); sets <html lang>
  lib/contact.ts           Phone, WhatsApp URL builder, email, Facebook, offices (with country code)
  lib/countries.ts         Countries shown in the flag strip (code + bn/en names)
  lib/utils.ts             cn() class merge helper
  components/
    SectionHeader.tsx      Shared eyebrow + title + optional subtitle (dark variant)
    Flag.tsx               <Flag code="PT" /> SVG flag; add new codes to its FLAGS map
    Navbar.tsx             Sticky white header, anchor links, EN/বাং toggle, consultation CTA
    HeroSection.tsx        Headline, highlights, 2 CTAs, 4 stats, background hero-bg.jpg
    ClientCountriesStrip.tsx  "Trusted by clients in" flag strip under the hero
    ServicesSection.tsx    6 service cards (#services)
    LeaseDealSection.tsx   Portugal land "Hot deal" (#lease)
    ConsultantSection.tsx  Shahadat Nayem spotlight + free consultation CTA (#consultation)
    HowItWorksSection.tsx  4 steps (#how-it-works)
    PropertiesSection.tsx  Property cards with Enquire buttons (#properties)
    AboutSection.tsx       "Why us" 6-item grid (#why-us)
    TeamSection.tsx        Team grid (#team)
    TestimonialsSection.tsx  Service tag + flag per client (#testimonials)
    ContactSection.tsx     Final CTA band (#contact)
    Footer.tsx             Brand, contacts, offices, copyright (auto year)
    WhatsAppButton.tsx     Floating WhatsApp button
  assets/
    logo.png               Original logo (has a baked-in checkerboard, avoid using it)
    logo-mark.png          Transparent, cropped emblem used in the navbar
    hero-bg.jpg            Hero background (skyline)
    property-*.jpg         Original flyer images (unused)
    property-*-card.jpg    Cropped, text-free versions used in cards
```

## Page order (`src/pages/Index.tsx`)

Navbar, Hero, Client countries strip, Services, Lease deal, Consultant, How it works, Properties, Why us, Team, Testimonials, Contact CTA, Footer, floating WhatsApp button.

When adding a section: give it an `id`, add `scroll-mt-16` (the sticky navbar is 64px tall), use `SectionHeader`, and add a navbar link only if it is a primary destination.

## Conventions

- Translations: `const { t, lang } = useLanguage();` then `t('বাংলা', 'English')`. For numbers in Bangla, pass Bangla digits (for example `t('১৫+', '15+')`).
- Links: use `whatsappUrl(message?)` from `lib/contact.ts`; pass an English pre-filled message for property-specific enquiries. External links need `target="_blank" rel="noopener noreferrer"`.
- Styling: Tailwind utility classes only; theme tokens are in `src/index.css` and `tailwind.config.ts`. See [content-guidelines.md](./content-guidelines.md) for the design system.
- Images: put static photos in `public/` (referenced by absolute path) or `src/assets/` (imported). Crop or replace any image containing ad text or watermarks.
- Only comment code when it needs clarification.
- `src/App.css` is leftover Vite boilerplate and is not imported.
