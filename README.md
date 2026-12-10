<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo/truemarket-horizontal-dark.svg">
  <img src="public/logo/truemarket-horizontal-light.svg" alt="TrueMarket" width="300">
</picture>

### Point of sale and store operations for a single South African shop

Checkout, stock, staff, shifts and sales reports in one place, with a separate workspace for each role.

<a href="https://pos-system-kappa-nine.vercel.app/demo"><img src="https://img.shields.io/badge/live_demo-no_login_%E2%86%92-D6ED78?style=for-the-badge&labelColor=132E26" alt="Open the live demo, no login needed"></a>
<a href="#product-tour"><img src="https://img.shields.io/badge/product_tour-32s_video-21473B?style=for-the-badge&labelColor=132E26" alt="Watch the 32-second product tour"></a>
<a href="docs/OPERATIONS.md"><img src="https://img.shields.io/badge/operations_guide-read-21473B?style=for-the-badge&labelColor=132E26" alt="Read the operations guide"></a>

<img src="https://img.shields.io/badge/Next.js_16-132E26?style=flat-square&logo=nextdotjs&logoColor=F4F6F1" alt="Next.js 16">
<img src="https://img.shields.io/badge/React_19-132E26?style=flat-square&logo=react&logoColor=D6ED78" alt="React 19">
<img src="https://img.shields.io/badge/TypeScript-132E26?style=flat-square&logo=typescript&logoColor=D6ED78" alt="TypeScript">
<img src="https://img.shields.io/badge/Supabase-132E26?style=flat-square&logo=supabase&logoColor=D6ED78" alt="Supabase">
<img src="https://img.shields.io/badge/Tailwind_CSS_4-132E26?style=flat-square&logo=tailwindcss&logoColor=D6ED78" alt="Tailwind CSS 4">
<img src="https://img.shields.io/badge/currency-ZAR-132E26?style=flat-square&labelColor=21473B" alt="Currency: ZAR">

<br>

<img src="docs/screenshots/login.png" alt="TrueMarket staff sign-in screen: a dark green panel reading 'A steadier start to every shift' beside the sign-in form" width="100%">

<sub><a href="#product-tour">Product tour</a> · <a href="#features">Features</a> · <a href="#roles">Roles</a> · <a href="#tech-stack">Tech stack</a> · <a href="#run-locally">Run locally</a> · <a href="#project-structure">Project structure</a> · <a href="#notes">Notes</a></sub>

</div>

<br>

## Product tour

A 32-second look at TrueMarket, recorded from the [live demo](https://pos-system-kappa-nine.vercel.app/demo): the dashboard, a checkout from scan to paid, products, stock reorder alerts, sales history and reports.

<a href="docs/video/truemarket-product-video.mp4"><img src="docs/video/truemarket-video-poster.jpg" alt="TrueMarket product tour video: the checkout screen with a coffee and croissant order and VAT included. Click to play." width="100%"></a>

<sub>Click the image to play the video. Want to try it yourself? The <a href="https://pos-system-kappa-nine.vercel.app/demo">live demo</a> opens in the Owner view with sample data, no sign-in needed.</sub>

## Features

<table>
<tr>
<td width="50%" valign="top">

**Checkout**
- Barcode or text search, built for USB keyboard-wedge scanners
- Discounts, cash, card, EFT and QR payments
- VAT and cash rounding in ZAR
- Held carts and shift management
- Offline sale queue that syncs later

</td>
<td width="50%" valign="top">

**Catalogue and stock**
- Categories, variants and product images
- CSV import and export
- Stock adjustments and reorder levels
- Delivery receiving and purchase orders
- Reviewed full-store stock counts

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Sales and reporting**
- Sales history and printable receipts
- Partial or full refunds with payout method and reference
- Date-range reports with VAT, refunds and cashier breakdown
- CSV export

</td>
<td width="50%" valign="top">

**Running the store**
- Team invitations and staff access control
- Store branding and POS settings
- Promotions and sales targets
- Shift records and activity history
- Developer workspace with feature flags

</td>
</tr>
</table>

## Roles

Each role signs in to its own workspace. The live demo shows the Owner view. Access is enforced in the database with Supabase Row Level Security, not only in the UI.

| Role | What they can do |
| --- | --- |
| **Cashier** | Run checkout, hold carts and manage their shift |
| **Manager** | Everything a cashier can, plus receive deliveries, finish stock counts and view sales reports |
| **Owner** | Full access, including team invitations, store settings, promotions, targets and shifts |
| **Dev** | Activity history and feature flags, with no access to reports, costs, refunds or prices |

## Tech stack

| Layer | Tools |
| --- | --- |
| App | Next.js 16 App Router, React 19, TypeScript |
| Data and auth | Supabase Auth, PostgreSQL, Row Level Security, Storage |
| Business logic | Server actions and PostgreSQL functions (RPCs) |
| Styling | Tailwind CSS 4 |
| Validation | Zod |
| Offline | IndexedDB sale queue in the browser |

## Run locally

**Requirements:** Node.js 20.9 or later and a Supabase project.

**1. Install**

```bash
npm ci
```

**2. Configure.** Copy `.env.example` to `.env.local` and fill in your Supabase values:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> [!WARNING]
> Keep `SUPABASE_SERVICE_ROLE_KEY` on the server. Never expose it in client code or share it with staff.

**3. Set up the database.** Apply the SQL files in `supabase/migrations` in filename order, using the Supabase CLI or the dashboard SQL editor. They create the schema, access policies, functions and storage buckets the app needs.

**4. Create the first owner.** Create an account through a trusted Supabase Auth or admin workflow and set its `profiles.role` to `owner`. The owner can then invite managers and cashiers from inside the app.

**5. Start the app**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page redirects to `/login`.

<details>
<summary><b>Other commands</b></summary>

```bash
npm run lint    # check code style
npm run build   # production build
npm run start   # run the production build
```

</details>

<details>
<summary><b>Demo data</b></summary>

`supabase/seed_supermarket_demo.sql` fills the database with sample supermarket data. Review it first and only run it on a non-production database.

</details>

## Project structure

```text
app/                    Pages, server actions and UI
  pos/                  Checkout screen and offline queue
  catalog/              Products, categories and CSV import/export
  inventory/            Deliveries, purchase orders and stock counts
  sales/                Sales history and refunds
  reports/              Date-range reports and CSV export
  owner/                Team, store, POS settings, shifts and activity
  dev/                  Developer activity and feature flags
lib/                    Supabase clients, database types and shared helpers
supabase/migrations/    Schema, business functions and access policies
docs/OPERATIONS.md      Backups, daily checks and launch checklist
```

## Notes

- TrueMarket records refunds and payment references. It does **not** process card payments or move money.
- Sales made offline are only final once they sync.
- Before using it in a live store, work through the launch checklist in [`docs/OPERATIONS.md`](docs/OPERATIONS.md). It covers the browser, barcode scanner, receipt printer and role restrictions.

<br>

<div align="center">
<sub>Built by <a href="https://github.com/Legionaka">Legion Cunningham</a> · Johannesburg</sub>
</div>
