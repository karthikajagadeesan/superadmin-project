# Plugin App & WordPress UI — Architecture Guide
### Project: `superadmin-project` | Scope: Plugin App + WordPress UI Only

> ⚠️ **DO NOT MODIFY:** `booking`, `ticketing`, `dashboard`, `users` — unchanged.
> This document covers **only** the Plugin App (Super Admin) and WordPress UI additions.

---

## Table of Contents

1. [Folder Structure — What to Add](#1-folder-structure--what-to-add)
2. [Sidebar Accordion Changes](#2-sidebar-accordion-changes)
3. [Plugin App — File Map](#3-plugin-app--file-map)
4. [WordPress UI — File Map](#4-wordpress-ui--file-map)
5. [Script Copy & Embed Logic](#5-script-copy--embed-logic)
6. [Super Admin Hidden from WordPress](#6-super-admin-hidden-from-wordpress)
7. [Database Tables](#7-database-tables)
8. [License Key Validation API](#8-license-key-validation-api)
9. [API Routes](#9-api-routes)
10. [Type Definitions](#10-type-definitions)
11. [Environment Variables](#11-environment-variables)

---

## 1. Folder Structure — What to Add

Only the `[NEW]` items below need to be created. Everything marked `[EXISTING]` stays exactly as-is.

```
superadmin-project/
│
├── app/
│   ├── (auth)/                                           [EXISTING — untouched]
│   ├── (main)/
│   │   ├── booking/                                      [EXISTING — untouched]
│   │   ├── dashboard/                                    [EXISTING — untouched]
│   │   ├── ticketing/                                    [EXISTING — untouched]
│   │   ├── users/                                        [EXISTING — untouched]
│   │   ├── layout.tsx                                    [EXISTING — untouched]
│   │   │
│   │   ├── plugin/                                       [NEW — Plugin App / Super Admin]
│   │   │   ├── page.tsx                                  [NEW — redirect → /plugin/overview]
│   │   │   ├── overview/
│   │   │   │   └── page.tsx                              [NEW — Super Admin dashboard]
│   │   │   ├── licenses/
│   │   │   │   ├── page.tsx                              [NEW — license table]
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx                          [NEW — license detail/edit]
│   │   │   ├── memberships/
│   │   │   │   └── page.tsx                              [NEW — membership records]
│   │   │   ├── payments/
│   │   │   │   └── page.tsx                              [NEW — Stripe payment records]
│   │   │   └── script/
│   │   │       └── page.tsx                              [NEW — copy script page]
│   │   │
│   │   └── wordpress-UI/                                 [NEW — WordPress UI viewer]
│   │       └── page.tsx                                  [NEW — renders converted GitHub UI]
│   │
│   ├── actions/                                          [EXISTING — untouched]
│   │
│   └── api/                                              [NEW]
│       ├── license/
│       │   ├── validate/
│       │   │   └── route.ts                              [NEW]
│       │   ├── activate/
│       │   │   └── route.ts                              [NEW]
│       │   └── deactivate/
│       │       └── route.ts                              [NEW]
│       ├── stripe/
│       │   ├── checkout/
│       │   │   └── route.ts                              [NEW]
│       │   └── webhook/
│       │       └── route.ts                              [NEW]
│       └── plugin/
│           └── embed/
│               └── route.ts                              [NEW — serves WordPress embed JS]
│
├── components/
│   ├── auth/                                             [EXISTING — untouched]
│   ├── booking-app/                                      [EXISTING — untouched]
│   ├── layout/                                           [EXISTING — untouched]
│   ├── shared/                                           [EXISTING — untouched]
│   ├── sidebar/                                          [EXISTING — ADD accordion only]
│   ├── ticketing-app/                                    [EXISTING — untouched]
│   ├── ui/                                               [EXISTING — untouched]
│   │   ├── error-state.tsx                               [EXISTING — untouched]
│   │   ├── header.tsx                                    [EXISTING — untouched]
│   │   ├── loading-state.tsx                             [EXISTING — untouched]
│   │   └── theme-provider.tsx                            [EXISTING — untouched]
│   │
│   ├── plugin/                                           [NEW — Super Admin components]
│   │   ├── OverviewCards.tsx                             [NEW — KPI stat cards]
│   │   ├── RevenueChart.tsx                              [NEW — monthly revenue chart]
│   │   ├── LicenseTable.tsx                              [NEW — license management table]
│   │   ├── LicenseStatusBadge.tsx                        [NEW — active/expired/suspended badge]
│   │   ├── MembershipTable.tsx                           [NEW — membership records table]
│   │   ├── PaymentTable.tsx                              [NEW — Stripe payments table]
│   │   └── ScriptCopyBlock.tsx                           [NEW — copy-to-clipboard script box]
│   │
│   └── wordpress-UI/                                     [NEW — converted from GitHub repo]
│       ├── index.tsx                                     [NEW — layout router]
│       ├── WPLayout1.tsx                                 [NEW — Tilted Fan Grid]
│       ├── WPLayout2.tsx                                 [NEW — Accordion Slider]
│       ├── WPLayout3.tsx                                 [NEW — Offset Grid Swiper]
│       ├── WPLayout4.tsx                                 [NEW — Info Card Grid]
│       ├── WPPopup.tsx                                   [NEW — Detail Modal]
│       ├── WPVideoCard.tsx                               [NEW — Hover Video Card]
│       ├── mockData.ts                                   [NEW — dev data]
│       └── types.ts                                      [NEW — shared interfaces]
│
├── lib/
│   ├── supabase/                                         [EXISTING — untouched]
│   │   ├── client.ts                                     [EXISTING]
│   │   ├── index.ts                                      [EXISTING]
│   │   ├── proxy.ts                                      [EXISTING]
│   │   └── server.ts                                     [EXISTING]
│   └── utils.ts                                          [EXISTING — untouched]
│
├── supabase/                                             [EXISTING — write SQL into these]
│   ├── membership_scheme.sql                             [EXISTING — add schema content]
│   ├── s22_videoplayer_scheme.sql                        [EXISTING — add schema content]
│   └── stripe_details_scheme.sql                         [EXISTING — add schema content]
│
├── types/
│   ├── database-type.ts                                  [EXISTING — EXTEND with new types]
│   └── general-type.ts                                   [EXISTING — EXTEND with new types]
│
└── .env.local                                            [EXISTING — ADD Stripe + license vars]
```

---

## 2. Sidebar Accordion Changes

> Only modify `components/sidebar/`. Do not change any page routes for booking, ticketing, or dashboard.

### Current Sidebar (assumed flat list)

```
Dashboard
Booking
Ticketing
Users
```

### Updated Sidebar Structure

```
Dashboard                              ← unchanged

Applications  ▾  (accordion header)
  ├── Booking App                      ← links to existing /booking
  ├── Ticketing App                    ← links to existing /ticketing
  └── Plugin App  ▾  (sub-accordion)
        ├── Overview                   → /plugin/overview
        ├── Licenses                   → /plugin/licenses
        ├── Memberships                → /plugin/memberships
        ├── Payments                   → /plugin/payments
        └── Copy Script                → /plugin/script

WordPress UI                           ← NEW separate section (not inside Applications)
                                          links to /wordpress-UI
Users                                  ← unchanged
```

### Accordion Behavior Rules

| Rule | Detail |
|---|---|
| `Applications` accordion | Expands/collapses to show all 3 apps |
| `Plugin App` sub-accordion | Nested inside Applications, expands to show plugin nav items |
| `WordPress UI` | Standalone sidebar item — NOT inside Applications accordion |
| Active state | Highlight current route segment using `usePathname()` |
| Default state | Applications collapsed on first load; expands when any `/plugin/*` route is active |

---

## 3. Plugin App — File Map

### `app/(main)/plugin/` — Page Responsibilities

| File | Route | What it renders |
|---|---|---|
| `page.tsx` | `/plugin` | Redirect → `/plugin/overview` |
| `overview/page.tsx` | `/plugin/overview` | Super Admin dashboard (KPI cards + charts + recent purchases) |
| `licenses/page.tsx` | `/plugin/licenses` | Full license key management table |
| `licenses/[id]/page.tsx` | `/plugin/licenses/:id` | Edit single license status, validity, version |
| `memberships/page.tsx` | `/plugin/memberships` | All membership records with user info |
| `payments/page.tsx` | `/plugin/payments` | Stripe payment history |
| `script/page.tsx` | `/plugin/script` | Display copyable embed script + instructions |

### `components/plugin/` — Component Responsibilities

| Component | Used In | Purpose |
|---|---|---|
| `OverviewCards.tsx` | `/plugin/overview` | 6 KPI stat cards (total licenses, active, expired, revenue MoM, members) |
| `RevenueChart.tsx` | `/plugin/overview` | Monthly revenue bar/line chart (last 12 months) |
| `LicenseTable.tsx` | `/plugin/licenses` | Table with columns: key (masked), status, validity, version, actions |
| `LicenseStatusBadge.tsx` | `LicenseTable`, `[id]` page | Color-coded badge: green=active, red=expired, orange=suspended |
| `MembershipTable.tsx` | `/plugin/memberships` | Table: user email, plan, license key, active status |
| `PaymentTable.tsx` | `/plugin/payments` | Table: date, user, amount, currency, status, Stripe receipt link |
| `ScriptCopyBlock.tsx` | `/plugin/script` | Code block showing embed script + one-click copy button |

### `app/(main)/plugin/script/page.tsx` — Script Page Logic

This page generates and displays the embed script for the Super Admin to copy. The script is what gets pasted into WordPress.

```
Page renders:
  1. Explanation text: "Copy this script and paste it into your WordPress site"
  2. ScriptCopyBlock component showing the embed snippet
  3. Usage instructions (see Section 5 for script content)
  4. Warning: "Do not share this script publicly — it contains your embed endpoint"
```

---

## 4. WordPress UI — File Map

> The WordPress UI components are converted from the GitHub repository:
> **[https://github.com/karthikajagadeesan/test-wordpress](https://github.com/karthikajagadeesan/test-wordpress)**
>
> All source files (`view.php`, `assets/style.css`, `assets/script.js`) are ported to React/TSX.
> Refer to the **WordPress UI → Next.js Conversion Guide** for the complete conversion instructions.

### `app/(main)/wordpress-UI/page.tsx` — Responsibilities

```
1. Renders the WordPress UI section heading
2. Imports and renders components from components/wordpress-UI/
3. Handles ?embed=1 query param — strips admin chrome for WordPress iframe mode
4. Handles ?layout=1|2|3|4 for layout preview switching
5. This page ONLY shows the eCommerce UI (no Super Admin elements visible here)
```

### `components/wordpress-UI/` — Component Map

| File | Purpose |
|---|---|
| `index.tsx` | Layout router — reads `entries[0].layout` and renders the correct layout |
| `WPLayout1.tsx` | Tilted fan grid (odd cards rotate +1.18°, even −2°) |
| `WPLayout2.tsx` | Accordion/expand slider — active card expands wide |
| `WPLayout3.tsx` | Offset stagger grid with Swiper-style navigation |
| `WPLayout4.tsx` | 4-col × 2-row slick grid with name + profession below each card |
| `WPPopup.tsx` | Detail modal — name, profession, bio, style tags, video |
| `WPVideoCard.tsx` | Single card — image fades out on hover, video autoplays |
| `mockData.ts` | Development data — replace with Supabase query when ready |
| `types.ts` | Shared TypeScript interfaces (`GridEntry`, `PopupState`, `LayoutType`) |

### GitHub → Component Naming Convention

| GitHub Source File | Next.js Destination |
|---|---|
| `view.php` → `s22_layout_master()` | `components/wordpress-UI/WPLayout1.tsx` |
| `view.php` → `s22_layout_master2()` | `components/wordpress-UI/WPLayout2.tsx` |
| `view.php` → `s22_layout_master3()` | `components/wordpress-UI/WPLayout3.tsx` |
| `view.php` → `s22_layout_master4()` | `components/wordpress-UI/WPLayout4.tsx` |
| `assets/style.css` | `globals.css` additions |
| `assets/script.js` | `WPVideoCard.tsx`, `WPPopup.tsx`, `WPLayout3.tsx` |
| `activation.php` | Reference only — Supabase handles DB |
| `license.php` | `app/api/license/validate/route.ts` |
| `admin.php`, `admin.css`, `admin.js` | `components/plugin/` (Super Admin — separate) |

> **Note:** Only `view.php`, `assets/style.css`, and `assets/script.js` are converted for the WordPress UI.
> Admin files belong in `components/plugin/` per this Architecture document.

### Static Assets to Copy

Copy the following from the GitHub repo's `assets/image/` folder into `public/wordpress-ui/images/`:

```
assets/image/solution22.gif  →  public/wordpress-ui/images/solution22.gif
assets/image/formbg.jpg      →  public/wordpress-ui/images/formbg.jpg
assets/image/Composition.gif →  public/wordpress-ui/images/Composition.gif
assets/image/Remove.gif      →  public/wordpress-ui/images/Remove.gif
assets/image/add.gif         →  public/wordpress-ui/images/add.gif
assets/image/bin.gif         →  public/wordpress-ui/images/bin.gif
assets/image/edit.gif        →  public/wordpress-ui/images/edit.gif
```

---

## 5. Script Copy & Embed Logic

### What the Script Does

When the Super Admin copies the script from `/plugin/script` and pastes it into WordPress, it injects an iframe that loads **only** the eCommerce UI — no Super Admin panel, no plugin routes.

### Embed Script (shown in `ScriptCopyBlock.tsx`)

```html
<!-- S22 Video Player — Paste this into your WordPress page/post -->
<div id="s22-plugin-root" data-key="YOUR_LICENSE_KEY"></div>
<script src="https://YOUR_APP_URL/api/plugin/embed" async defer></script>
```

### What `/api/plugin/embed` Returns (JavaScript)

```
GET /api/plugin/embed
→ Content-Type: application/javascript

Script logic:
  1. Find <div id="s22-plugin-root">
  2. Read data-key attribute (license key)
  3. POST /api/license/validate { license_key }
  4. If valid   → inject <iframe src="/wordpress-UI?embed=1&key=...">
  5. If expired → inject expired notice div
  6. If invalid → inject invalid key notice div
  7. No Super Admin routes are ever referenced or loaded
```

### Route Separation — Critical Rule

| Route | Accessible from WordPress embed | Accessible from Super Admin |
|---|---|---|
| `/wordpress-UI` (with `?embed=1`) | ✅ Yes — iframe loads this | ✅ Yes — sidebar link |
| `/plugin/*` | ❌ Never — not referenced in embed script | ✅ Yes — Super Admin only |
| `/api/license/validate` | ✅ Yes — called by embed script | ✅ Yes — called by admin |
| `/api/plugin/embed` | ✅ Yes — this IS the embed script | ✅ Yes — displayed in copy block |

---

## 6. Super Admin Hidden from WordPress

### How Super Admin is Kept Hidden

```
1. The embed script ONLY loads /wordpress-UI?embed=1
   → No reference to /plugin/* routes anywhere in the script
   → WordPress users never see or receive any admin URLs

2. /plugin/* routes are protected by middleware
   → middleware.ts checks for admin session
   → Unauthenticated requests → redirect to /(auth)/login
   → Even if someone guesses the URL, they cannot access it

3. The wordpress-UI page detects embed mode
   → if searchParams.embed === '1' → render ONLY eCommerce UI components
   → No sidebar, no header, no admin navigation rendered

4. API routes used by WordPress (/api/license/validate, /api/plugin/embed)
   → These are public — intentionally
   → They contain NO admin data, only license validation responses
```

### `middleware.ts` — Route Protection Rule

```
Protected:  /plugin/*          → require admin session
Protected:  /admin/*           → require admin session
Public:     /wordpress-UI      → allow all (embed mode check done inside page)
Public:     /api/license/*     → allow all (license validation is public)
Public:     /api/plugin/embed  → allow all (this is the public embed script)
Public:     /api/stripe/webhook → allow (Stripe signature verification handles auth)
```

---

## 7. Database Tables

All three SQL files already exist in `supabase/`. Write the following SQL into each file.

---

### `supabase/s22_videoplayer_scheme.sql`

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Shared trigger for updated_at (run once)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS s22_video_player (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  license_key   VARCHAR(64)  NOT NULL UNIQUE,
  validity      TIMESTAMPTZ  NOT NULL,
  status        VARCHAR(20)  NOT NULL DEFAULT 'active'
                CHECK (status IN ('active', 'expired', 'suspended')),
  version       VARCHAR(20)  NOT NULL,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_s22_updated_at
  BEFORE UPDATE ON s22_video_player
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_s22_license_key ON s22_video_player (license_key);
CREATE INDEX IF NOT EXISTS idx_s22_status       ON s22_video_player (status);

ALTER TABLE s22_video_player ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access to s22_video_player"
  ON s22_video_player FOR ALL USING (auth.role() = 'service_role');
```

**Columns:**

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | PK, auto-generated |
| `license_key` | VARCHAR(64) | Unique — format: `S22-XXXX-XXXX-XXXX-XXXX` |
| `validity` | TIMESTAMPTZ | Expiry date — set to `NOW() + INTERVAL '1 year'` on creation |
| `status` | VARCHAR(20) | `active` · `expired` · `suspended` |
| `version` | VARCHAR(20) | Plugin version e.g. `2.1.0` |

---

### `supabase/membership_scheme.sql`

```sql
CREATE TABLE IF NOT EXISTS membership (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID         NOT NULL
                REFERENCES auth.users(id) ON DELETE CASCADE,
  license_id    UUID         NOT NULL
                REFERENCES s22_video_player(id) ON DELETE CASCADE,
  plan          VARCHAR(50)  NOT NULL DEFAULT 'standard'
                CHECK (plan IN ('standard', 'pro', 'enterprise')),
  is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_user_license UNIQUE (user_id, license_id)
);

CREATE TRIGGER set_membership_updated_at
  BEFORE UPDATE ON membership
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_membership_user_id    ON membership (user_id);
CREATE INDEX IF NOT EXISTS idx_membership_license_id ON membership (license_id);

ALTER TABLE membership ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own memberships"
  ON membership FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role full access to membership"
  ON membership FOR ALL USING (auth.role() = 'service_role');
```

**Columns:**

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | PK, auto-generated |
| `user_id` | UUID | FK → `auth.users(id)` (Supabase built-in auth) |
| `license_id` | UUID | FK → `s22_video_player(id)` |
| `plan` | VARCHAR(50) | `standard` · `pro` · `enterprise` |
| `is_active` | BOOLEAN | Whether this membership is currently active |

---

### `supabase/stripe_details_scheme.sql`

```sql
CREATE TABLE IF NOT EXISTS stripe_details (
  id                  UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID          REFERENCES auth.users(id)       ON DELETE SET NULL,
  license_id          UUID          REFERENCES s22_video_player(id) ON DELETE SET NULL,
  stripe_payment_id   VARCHAR(128)  NOT NULL UNIQUE,
  stripe_customer_id  VARCHAR(128),
  stripe_session_id   VARCHAR(128),
  amount_total        INTEGER       NOT NULL,
  currency            VARCHAR(10)   NOT NULL DEFAULT 'usd',
  payment_status      VARCHAR(30)   NOT NULL DEFAULT 'pending'
                      CHECK (payment_status IN ('succeeded','pending','failed','refunded')),
  payment_method      VARCHAR(50),
  receipt_url         TEXT,
  metadata            JSONB,
  created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_stripe_updated_at
  BEFORE UPDATE ON stripe_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_stripe_user_id        ON stripe_details (user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_license_id     ON stripe_details (license_id);
CREATE INDEX IF NOT EXISTS idx_stripe_payment_status ON stripe_details (payment_status);
CREATE INDEX IF NOT EXISTS idx_stripe_created_at     ON stripe_details (created_at);

ALTER TABLE stripe_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own payments"
  ON stripe_details FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role full access to stripe_details"
  ON stripe_details FOR ALL USING (auth.role() = 'service_role');
```

**Columns:**

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | PK, auto-generated |
| `user_id` | UUID | FK → `auth.users(id)` — the buyer |
| `license_id` | UUID | FK → `s22_video_player(id)` — set after license is generated |
| `stripe_payment_id` | VARCHAR(128) | Stripe PaymentIntent ID e.g. `pi_3Qx...` |
| `stripe_customer_id` | VARCHAR(128) | Stripe Customer ID |
| `stripe_session_id` | VARCHAR(128) | Stripe Checkout Session ID |
| `amount_total` | INTEGER | Amount in smallest currency unit (cents) |
| `currency` | VARCHAR(10) | ISO code — `usd`, `gbp`, `eur` |
| `payment_status` | VARCHAR(30) | `succeeded` · `pending` · `failed` · `refunded` |
| `payment_method` | VARCHAR(50) | e.g. `card`, `bank_transfer` |
| `receipt_url` | TEXT | Stripe-hosted receipt link |
| `metadata` | JSONB | Any additional Stripe event data |

### SQL Execution Order

```
Run in this order (foreign key dependencies):

  1. s22_videoplayer_scheme.sql     ← no dependencies
  2. membership_scheme.sql          ← depends on s22_video_player
  3. stripe_details_scheme.sql      ← depends on s22_video_player
```

### Entity Relationships

```
auth.users (Supabase built-in)
     │ id
     ├────────────────────────────────┐
     ▼                                ▼
membership                      stripe_details
  user_id  → auth.users.id        user_id    → auth.users.id
  license_id → ─────────────┐     license_id → ─────────────┐
                             │                               │
                             ▼                               ▼
                      s22_video_player  ◄───────────────────┘
                        id (PK)
                        license_key (UNIQUE)
                        validity
                        status
                        version
```

---

## 8. License Key Validation API

### Activation Flow (WordPress → API)

```
WordPress site (PHP / JS)
  │
  │  POST /api/license/validate
  │  Body: { license_key: "S22-XXXX-XXXX-XXXX-XXXX" }
  │
  ▼
Next.js API Route (app/api/license/validate/route.ts)
  │
  │  Uses: lib/supabase/server.ts  (service_role key)
  │  Query: SELECT * FROM s22_video_player WHERE license_key = $input
  │
  ├── Not found
  │     → 404  { error: "invalid_key", message: "..." }
  │
  ├── Found, status = 'suspended'
  │     → 403  { error: "suspended", message: "..." }
  │
  ├── Found, status = 'active', validity < NOW()
  │     → UPDATE s22_video_player SET status = 'expired'
  │     → 200  { status: "expired", validity: "...", days_remaining: 0 }
  │
  └── Found, status = 'active', validity >= NOW()
        → 200  { status: "valid", validity: "...", days_remaining: N }
```

### Response Shapes

**Valid (200):**
```json
{
  "status": "valid",
  "license_key": "S22-XXXX-XXXX-XXXX-XXXX",
  "validity": "2027-03-18T23:59:59.000Z",
  "version": "2.1.0",
  "days_remaining": 365
}
```

**Expired (200):**
```json
{
  "status": "expired",
  "license_key": "S22-XXXX-XXXX-XXXX-XXXX",
  "validity": "2025-01-15T23:59:59.000Z",
  "version": "2.1.0",
  "days_remaining": 0
}
```

**Not Found (404):**
```json
{
  "error": "invalid_key",
  "message": "The provided license key does not exist."
}
```

**Suspended (403):**
```json
{
  "error": "suspended",
  "message": "This license has been suspended. Please contact support."
}
```

### License Status State Machine

```
                 ┌─────────────────────────────┐
 [purchased]  ──►│          active              │
                 │   validity >= NOW()          │
                 └─────────────────────────────┘
                         │            │
               validity  │            │  Super Admin
               < NOW()   │            │  suspends
                         ▼            ▼
                    [expired]    [suspended]
                         │
               Super Admin renews
               (update validity + status = 'active')
                         │
                         ▼
                    [active] ←──────────────────
```

---

## 9. API Routes

### File → Endpoint → Purpose

| File | Method | Endpoint | Purpose |
|---|---|---|---|
| `api/license/validate/route.ts` | POST | `/api/license/validate` | Check license key — returns valid/expired/error |
| `api/license/activate/route.ts` | POST | `/api/license/activate` | Register domain against a license |
| `api/license/deactivate/route.ts` | POST | `/api/license/deactivate` | Remove domain registration |
| `api/stripe/checkout/route.ts` | POST | `/api/stripe/checkout` | Create Stripe Checkout Session |
| `api/stripe/webhook/route.ts` | POST | `/api/stripe/webhook` | Handle Stripe events — create license + store payment |
| `api/plugin/embed/route.ts` | GET | `/api/plugin/embed` | Return WordPress embed JavaScript |

### Stripe Webhook — Events to Handle

| Event | Action |
|---|---|
| `checkout.session.completed` | Generate `S22-XXXX` license key → INSERT all 3 tables → email buyer |
| `payment_intent.succeeded` | UPDATE `stripe_details.payment_status = 'succeeded'` |
| `charge.refunded` | UPDATE `payment_status = 'refunded'` → UPDATE license `status = 'suspended'` |

### Supabase Client to Use

```
All API routes that write to DB:
  → Import from lib/supabase/server.ts
  → Use SUPABASE_SERVICE_ROLE_KEY (server-only, never NEXT_PUBLIC_)
  → This bypasses RLS so server can always write regardless of user auth state
```

---

## 10. Type Definitions

### Add to `types/database-type.ts`

```typescript
// s22_video_player
export type LicenseStatus = 'active' | 'expired' | 'suspended'

export interface S22VideoPlayer {
  id: string
  license_key: string
  validity: string
  status: LicenseStatus
  version: string
  created_at: string
  updated_at: string
}

// membership
export type MembershipPlan = 'standard' | 'pro' | 'enterprise'

export interface Membership {
  id: string
  user_id: string
  license_id: string
  plan: MembershipPlan
  is_active: boolean
  created_at: string
  updated_at: string
}

// stripe_details
export type PaymentStatus = 'succeeded' | 'pending' | 'failed' | 'refunded'

export interface StripeDetail {
  id: string
  user_id: string | null
  license_id: string | null
  stripe_payment_id: string
  stripe_customer_id: string | null
  stripe_session_id: string | null
  amount_total: number
  currency: string
  payment_status: PaymentStatus
  payment_method: string | null
  receipt_url: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}
```

### Add to `types/general-type.ts`

```typescript
// License API responses
export interface LicenseValidateSuccess {
  status: 'valid' | 'expired'
  license_key: string
  validity: string
  version: string
  days_remaining: number
}

export interface LicenseValidateError {
  error: 'invalid_key' | 'suspended'
  message: string
}

export type LicenseValidateResponse =
  | LicenseValidateSuccess
  | LicenseValidateError

// Admin overview KPIs
export interface AdminOverviewStats {
  total_licenses: number
  active_licenses: number
  expired_licenses: number
  total_members: number
  revenue_all_time: number
  revenue_this_month: number
}
```

---

## 11. Environment Variables

### Add to `.env.local`

```env
# Supabase — already present, add service role key
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...          # Server-only — NEVER prefix NEXT_PUBLIC_

# Stripe
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...           # Stripe Dashboard → Developers → Webhooks

# App URL
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app

# License config
LICENSE_VALIDITY_DAYS=365
LICENSE_KEY_PREFIX=S22

# Email — send license key after purchase
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG....
EMAIL_FROM=noreply@your-app.com
```

### New Packages to Install

```bash
npm install stripe nodemailer
npm install --save-dev @types/nodemailer
```

| Package | Purpose |
|---|---|
| `stripe` | Stripe API client + webhook signature verification |
| `nodemailer` | Email license key to buyer after purchase |

---

## Summary — What Changes, What Doesn't

| Area | Status | Notes |
|---|---|---|
| `booking` | ✅ Untouched | No changes at all |
| `ticketing` | ✅ Untouched | No changes at all |
| `dashboard` | ✅ Untouched | No changes at all |
| `users` | ✅ Untouched | No changes at all |
| `sidebar` | 🔧 Extend only | Add accordion + WordPress UI item only |
| `app/(main)/plugin/` | 🆕 New | Full Super Admin panel |
| `app/(main)/wordpress-UI/` | 🆕 New | WordPress UI viewer — converted from GitHub repo |
| `components/plugin/` | 🆕 New | All admin components |
| `components/wordpress-UI/` | 🆕 New | Converted from GitHub repo source files |
| `app/api/` | 🆕 New | License + Stripe + embed API routes |
| `supabase/*.sql` | 🔧 Fill content | SQL already written — paste into existing files |
| `types/` | 🔧 Extend only | Add new interfaces to existing files |
| `.env.local` | 🔧 Extend only | Add Stripe + service role key vars |

---

*Document version: 5.0 — Plugin App + WordPress UI scope only | superadmin-project*