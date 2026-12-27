# Mendly Launch Checklist

Replace every bracketed placeholder below before removing `noindex` from legal pages or opening public traffic.

## Remaining `[bracket]` Placeholders

### Brand, Legal & Contact
- `[legal company name]` — `content/site.ts`, `content/pages.ts`
- `[email]` — `content/site.ts`, `content/trust.ts`, `content/pages.ts`
- `[date]` — `content/pages.ts` (`/privacy`, `/terms`, `/sms-terms`)
- `[lawyer to provide]` — `content/pages.ts` (`/privacy`, `/terms`, `/sms-terms`) — keep pages `noindex` until reviewed by counsel
- `[Privacy Policy URL]` — `content/home.ts` (waitlist privacy note)

### Product, Pricing & Trust
- `[Supported desktop OS]` — `content/site.ts` (SEO `operatingSystem`)
- `[card requirement and when setup fee is charged]` — `content/pricing.ts`
- `[terms]` — `content/pricing.ts` (Cancelling FAQ)
- `[messaging or call charges]` — `content/pricing.ts` (Other costs FAQ)
- `[storage location, AI providers, retention, training use]` — `content/trust.ts`

### About Page
- `[founder story]` — `content/pages.ts`
- `[founder photo]` — `content/pages.ts`

### Illustrative Example Placeholders (`content/home.ts`, unused legacy tabs/preview)
- `[Property Address]`, `[Client Name]`, `[Your Name]`, `[Folder Path]`, `[file access setup details]`, `[supported sync details]`, `[Buyer Name A]`, `[Seller Name B]`, `[Past Client C]`, `[Insert verified square footage, lot size, and disclosure notes]`

### Environment Variables
- `NEXT_PUBLIC_SITE_URL="https://[your-domain.com]"`
- `NEXT_PUBLIC_SUPABASE_URL="https://[your-project-ref].supabase.co"`
- `NEXT_PUBLIC_BOOKING_URL="https://[your-booking-url]"`
- `SUPABASE_SECRET_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`

## Features Marked `comingSoon`

- No features in the current codebase carry a `comingSoon: true` flag.
- Confirm availability details before launch for: desktop app supported OS, CRM sync partners, MLS connectivity ("where possible" on Team), and messaging/call carrier charges.

## Pre-Launch Checks
- [ ] Run `supabase/migrations/0002_create_contact_messages.sql` in production.
- [ ] Confirm `trial_leads` RLS allows server-only writes via `SUPABASE_SECRET_KEY`.
- [ ] Test `/start` and `/contact` live with Cloudflare Turnstile enabled.
- [ ] Remove `noindex` from `/privacy`, `/terms`, and `/sms-terms` only after legal copy is inserted.
- [ ] Run Playwright tests (`npx playwright test`) against the staging URL with Turnstile test keys.
- [ ] Review Lighthouse mobile scores (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1).
