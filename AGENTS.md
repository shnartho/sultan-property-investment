# AGENTS.md

Entry point for any AI agent or developer working on this repository. Read this file first, then the docs in [`agent/`](./agent).

## Project in one paragraph

Sultan Property & Investment is a bilingual (Bangla default, English toggle) single-page marketing website. The business sells property, land leasing, gold, commodity and index investments, plus professional consultation (trading, investment and career coaching), mainly to Bangladeshis living abroad. Every call to action leads to WhatsApp. The first consultation is free.

## Strict rules (always follow)

1. **Never use em dashes (Unicode U+2014) anywhere.** This applies to UI copy in both languages, code comments, docs, commit messages and replies. Use a comma, period, colon or parentheses instead. En dashes in numeric ranges (for example `8–12%`) are allowed. Before finishing, search the repo (excluding `node_modules`) for U+2014 and make sure it finds nothing.
2. **Every user-facing string must be bilingual** via `t('বাংলা', 'English')` from `useLanguage()`. Bangla is the first argument and the default language.
3. **Keep copy short.** One headline, at most one short supporting line, then bullets or cards. The owner explicitly asked for a professional, low-text site that makes the next step obvious.
4. **Do not invent business facts** (prices, locations, sizes, guarantees, legal claims). Ask the owner or leave them out.
5. **Contact details live only in [`src/lib/contact.ts`](./src/lib/contact.ts).** Never hardcode phone numbers, the WhatsApp URL, email or offices in components.
6. Do not commit or push unless the user asks.

## Docs

| File | Contents |
| --- | --- |
| [agent/business.md](./agent/business.md) | Business model, services, audience, team, current offers, contact info |
| [agent/tech.md](./agent/tech.md) | Stack, commands, file structure, page sections, conventions, known setup issues |
| [agent/content-guidelines.md](./agent/content-guidelines.md) | Tone, copy rules, bilingual and typography rules, design system |

## Quick start

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build to dist/
npm run lint
npm test
```

Keep these docs up to date when the business details, sections or conventions change.
