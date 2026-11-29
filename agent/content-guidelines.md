# Content and design guidelines

## Strict writing rules

- **No em dashes (Unicode U+2014) ever**, in either language, in UI copy, comments, docs or commits. Use a comma, period, colon or parentheses. En dashes are fine only in numeric ranges (`8–12%`).
- Short and scannable: a headline of up to about 8 words, at most one short supporting sentence, then bullets, cards or stats. Avoid paragraphs.
- Professional, confident and calm. No hype, no ALL CAPS sentences, no exclamation marks.
- Every section should point to the next step, usually "Book a free consultation" or "Chat on WhatsApp".
- Do not invent facts, guarantees or numbers (see `business.md`).

## Bilingual rules

- Bangla (`bn`) is the default language; English is the toggle.
- Every visible string goes through `t(bn, en)`. Keep both versions the same length and meaning.
- Use Bangla digits in Bangla strings (০১২৩৪৫৬৭৮৯).
- Letter-spacing breaks Bangla conjuncts. `src/index.css` resets any `tracking-*` class when `<html lang="bn">`. Elements that are always English (logo text) carry `lang="en"` to keep their spacing.
- Headings use Playfair Display with Noto Sans Bengali as the Bangla fallback; body text uses DM Sans + Noto Sans Bengali.

## Design system

- **Colors** (CSS variables in `src/index.css`, Tailwind names in `tailwind.config.ts`):
  - Navy: `navy`, `navy-light`, `navy-dark` (brand primary, dark sections, primary buttons)
  - Gold: `gold`, `gold-light`, `gold-dark` (accent; `bg-accent` is the main CTA button)
  - WhatsApp green `#25D366` only for WhatsApp-specific buttons
  - Red badge (`bg-red-600`) only for "Hot deal" labels
- **Section rhythm:** alternate light (`bg-background`, `bg-muted`) and dark (`bg-gradient-navy`) sections. Padding `py-20 lg:py-24`, content in `container`.
- **Section header:** always use `SectionHeader` (small uppercase eyebrow, then the title, then an optional one-line subtitle).
- **Cards:** `rounded-lg border border-border bg-card shadow-sm`, hover `shadow-corporate`.
- **Buttons:** primary `rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-foreground`; secondary is an outline in navy (light sections) or white/30 (dark sections).
- **Icons:** lucide-react, `h-4 w-4` to `h-6 w-6`, navy on light backgrounds and gold-light on dark backgrounds.
- Keep the layout responsive: check at 390px (mobile) and 1440px (desktop) before finishing.
