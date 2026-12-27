# Mendly Marketing Site

Next.js App Router website for **Mendly**, an AI assistant for US real estate agents on Telegram and WhatsApp.

## Local Setup

1. Install dependencies:
   ```bash
   bun install
   ```
2. Copy `.env.example` to `.env.local` and fill in values you need locally.
3. Start the dev server:
   ```bash
   bun run dev
   ```
4. Run quality checks:
   ```bash
   bun run lint
   ./node_modules/.bin/tsc --noEmit
   bun test
   ```

## Environment Variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical domain for metadata, sitemap, robots, and JSON-LD |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Optional publishable key for non-admin client flows |
| `SUPABASE_SECRET_KEY` | Server | Required for inserting into RLS-locked `trial_leads` and `contact_messages` |
| `TURNSTILE_SITE_KEY` | Server→Props | Cloudflare Turnstile site key for `/start` and `/contact` |
| `TURNSTILE_SECRET_KEY` | Server | Cloudflare Turnstile secret key |
| `RESEND_API_KEY` | Server | Optional Resend API key for confirmation and alert emails |
| `RESEND_FROM_EMAIL` | Server | Verified sender address |
| `RESEND_ALERT_TO` | Server | Internal recipient for new trial alerts |
| `NEXT_PUBLIC_BOOKING_URL` | Public | Safe HTTPS booking link shown after submitting `/start` |
| `NEXT_PUBLIC_ANALYTICS_DOMAIN` | Public | Optional cookie-free Plausible domain |
| `NEXT_PUBLIC_ANALYTICS_USES_COOKIES` | Public | Set `true` only if switching to cookie-based analytics (shows consent banner) |
| `ERROR_MONITORING_WEBHOOK_URL` | Server | Optional HTTPS webhook for sanitized server error reports |

## Supabase Migrations

Run the SQL files in `supabase/migrations/` in order using the Supabase CLI or SQL editor:

1. `0001_create_waitlist_signups.sql`
2. `0002_create_contact_messages.sql` (plus your `trial_leads` migration if not yet applied)

Both `trial_leads` and `contact_messages` enforce Row Level Security with no public `SELECT`/`UPDATE`/`DELETE` policies.

## Deploying to Vercel

1. Connect the repository to Vercel.
2. Configure all required environment variables for Production and Preview.
3. Confirm the build command is `bun run build` (with `NODE_ENV=production`).
4. After deployment, verify `/`, `/pricing`, `/trust`, `/solo-agents`, `/teams`, `/faq`, `/about`, `/contact`, `/robots.txt`, and `/sitemap.xml`.

## Rollback

1. Open **Vercel → Deployments**.
2. Select the last known healthy production deployment.
3. Click **Promote to Production** (instant DNS-free rollback).
4. If a database migration caused an issue, restore the Supabase point-in-time snapshot before re-running traffic.
