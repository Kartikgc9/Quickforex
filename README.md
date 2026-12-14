# Quick Forex — website

Redesigned Quick Forex Limited website: Next.js 15 (App Router), Tailwind CSS v4, Radix UI, lucide icons, flag-icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/app/` — every route (home, services, buy-forex, send-money-to/[country], buy-forex/[city], forex-card-for/[type], travel-packs/[dest], for/[segment], legal pages, quote/start flows)
- `src/lib/data.ts` — branches, cities, countries, card types, purpose codes, FAQs
- `src/lib/rates.ts` — live mid-market rates (ECB via Frankfurter, hourly) with snapshot fallback
- `src/lib/pricing.ts` — GST (CGST Rule 32) and TCS (§206C(1G)) logic
- `src/content/legal.json` — policy page content
- `src/app/api/enquiry/route.ts` — receives all site forms (validates + logs; connect to email/CRM before launch)

## Deploy (Netlify)

Connect this repo in Netlify → "Add new site" → "Import an existing project". Build settings come from `netlify.toml` (Next.js runtime is applied automatically). No environment variables are required.
