# BLAJAR.YOK — Complete English Course Enrollment Platform

**Belajar English, Grow with Confidence!** 🐢

BLAJAR.YOK is a functional English-learning platform demo: a public marketing site,
student accounts, a working shopping cart, checkout with order tracking, and a
full admin dashboard — all in one Next.js application.

> **Demo scope notice.** This version intentionally runs 100% on the browser
> (`localStorage`) so it can be deployed anywhere as a static site with **no
> backend**. It is a demonstration of the full product flow, **not** a
> production-secure system. See [Important Limitations](#important-limitations--security-notes).

---

## Feature Overview

### Public site (no login needed)
- Landing page: hero with original turtle mascot, About, Why Choose Us, Programs, Pricing, Learning Benefits, 3-step process, demo testimonials, FAQ accordion, English Tips preview.
- `/courses` — searchable/filterable/sortable course catalog.
- `/pricing` — full package table (Semi-Private clearly per-student; no fake discounts).
- `/tips` — microblog with article reader (`/tips?id=...`).
- `/about`, `/contact` (contact info is clearly-labeled placeholder).
- Sticky header with working nav, login/register, live cart counter + profile menu for logged-in students.
- **Add to Cart from anywhere** — visitors are redirected to login with their course selection preserved and auto-added after login/registration.

### Student area
- Register (validated: email format, password ≥ 8 chars, confirm match, duplicate-email rejection) and login (show/hide password, remember session, invalid-credential messages).
- Dashboard overview: welcome, stats (cart, orders, pending, cart value), recent order activity, available packages, account info.
- Browse Courses with search / type filter / price sorting.
- Cart: per-user isolation, quantity rules, remove item, clear cart (confirm), update cart, subtotal/total, empty state with mascot, persists across refresh.
- Checkout: student info, selected packages, enrollment notes, Place Order → unique order ID (`BY-YYMMDD-XXXX`), status **Pending**, cart auto-cleared, success page with the required message:
  *"Pesanan berhasil dibuat. Silakan pantau status pendaftaran melalui dashboard akun Anda."*
- My Orders: list, status filter chips, search by order ID, expandable order details. Students only ever see their own orders.
- Profile: edit name/email/phone with validation (email uniqueness enforced).

### Admin area (`/admin/login`)
Static demo credentials, shown on the login screen and here:

| Field | Value |
|---|---|
| Username | `admin` |
| Password | `Admin@123` |

> Public registration can **never** create an admin account. Students are
> redirected away from admin pages, and admin sessions live in a separate route
> group with its own guard.

- Overview: 6 stat cards (students, packages, orders, pending, paid, published articles), recent orders, recent registrations, course popularity bars — seeded with clearly-labeled sample data.
- Course Management: full CRUD (create, edit, delete-with-confirmation, active/inactive toggle). Changes instantly appear on the public site & student catalog.
- User Management: search, filter (status/role), user details incl. order history, activate/deactivate (confirm dialog). Passwords are never viewable in plain text.
- Order Management: search by ID, filter by status, order details, manual status updates (Pending → Awaiting Payment → Paid → Confirmed, or Cancelled) with confirmation dialogs for sensitive actions. Status changes are reflected in the student's My Orders immediately.
- Article (microblog) CRUD: create/edit/delete, publish/unpublish, dates, optional image URL — reflected on `/tips`.
- Testimonial CRUD: publish/unpublish, rating, always flagged as demo content (never presented as verified reviews).
- Website Settings: brand, hero, about, contact/social placeholders, `allowMultipleEnrollment` business rule, plus a **Reset Demo Data** button.

### Demo accounts for quick testing
| Role | Email / Username | Password |
|---|---|---|
| Student | `demo.student@blajaryok.id` | `Student@123` |
| Admin | `admin` | `Admin@123` |

The demo student ships with 3 sample orders so the dashboard/order views are
alive on first login.

---

## Tech Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (brand theme defined in `src/app/globals.css` via `@theme`)
- **Lucide React** icons
- **Framer Motion** (subtle, purposeful animation; honors `prefers-reduced-motion`)
- **Poppins** (headings) + **Inter** (body) via Google Fonts
- Persistence: **localStorage** behind a centralized data service (`src/lib/storage/db.ts`) with pub/sub + cross-tab sync

## Project Structure

```
src/
  app/
    (public)/            # public site + student commerce (shared header/footer)
      page.tsx           # landing
      about/ courses/ pricing/ tips/ contact/
      login/ register/ forgot-password/
      cart/ checkout/ checkout/success/
    dashboard/           # student area (guard + sidebar shell)
      page.tsx courses/ orders/ profile/
    admin/
      login/             # separate admin login route
      (panel)/           # guarded admin shell
        page.tsx courses/ users/ orders/ articles/ testimonials/ settings/
    layout.tsx           # metadata, fonts, providers
  components/
    layout/              # Header, Footer
    public/              # hero, sections, auth shell, tips client
    student/             # StudentShell, dashboard overview
    admin/               # AdminShell + CRUD contents
    shared/              # mascot SVG, UI primitives, guards, course card
  contexts/              # Toast, Auth, Cart providers
  lib/
    auth/ cart/ orders/ storage/ validation/
  config/brand.ts        # brand constants, nav, credentials
  data/seed.ts           # demo seed data
  types/                 # shared TypeScript interfaces
```

## Getting Started

Requirements: **Node.js 18.18+** (20 recommended) and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → http://localhost:3000
```

### Production build

```bash
# Standard (server) build
npm run build
npm start

# Static export (writes ./out) — used for GitHub Pages / static hosting
npm run build:static
```

### Environment variables (all optional)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_BASE_PATH` | Serve under a sub-path, e.g. `/blajaryok` (needed for GitHub *project* pages). |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG URL baked into metadata. |
| `STATIC_EXPORT=true` | Enables `output: 'export'` + unoptimized images (set automatically by `npm run build:static`). |

---

## Feature Testing Guide (walkthrough)

1. **Public browse** — open `/`, scroll through all sections, open the FAQ
   accordion, click *Read More* on an article, try nav links.
2. **Guest add-to-cart** — on `/courses` press *Add to Cart* while logged out →
   redirected to login with a notice; the selection is preserved.
3. **Register** — create an account (try a short password and a duplicate email
   to see validation). You land on the dashboard, logged in; the stashed course
   lands in your cart automatically.
4. **Cart** — open `/cart` (header icon). Remove an item, clear the cart, re-add
   courses, refresh the page — cart persists and is isolated per user.
5. **Checkout** — `/checkout` → add a note → *Place Order* → success page with
   order ID and Pending status.
6. **Student tracking** — `/dashboard/orders`: filter by status, search your
   order ID, open details.
7. **Profile** — `/dashboard/profile`: change name/phone, save, verify.
8. **Admin login** — `/admin/login` with `admin / Admin@123`.
9. **Admin flows** — edit a course price → see it on `/pricing` immediately;
   register another student → find them in Users; place an order as the student
   → move it Pending → Paid in admin → confirm the student sees *Paid*.
10. **Microblog & testimonials** — create/publish articles and testimonials, then
    verify they appear on `/tips` and the landing page.
11. **Settings** — change the hero headline, save, reload `/`; try
    *Reset Demo Data* to restore the seed state.

## Deployment

### Vercel
1. Push the repo to GitHub.
2. Import it at [vercel.com](https://vercel.com) — zero config needed
   (`vercel.json` is included).
3. Deploy. No env vars required.

### Netlify
`netlify.toml` is configured with `@netlify/plugin-nextjs` — connect the repo
and deploy. For a pure static export, change the build command to
`npm run build:static` and publish directory to `out`.

### GitHub Pages
1. In your repo: **Settings → Pages → Source: GitHub Actions**.
2. Push to `main` — the included workflow (`.github/workflows/deploy.yml`) runs
   `npm run build:static`, automatically sets `NEXT_PUBLIC_BASE_PATH` to
   `/<repo-name>` (except for `*.github.io` repos), and deploys `out/`.
3. The app needs **no server** for its demo mode, which is exactly what makes
   static export possible.

> Deployment targets do **not** support identical Next.js features: with
> `output: 'export'` there are no API routes, middleware, or ISR — which is why
> every dynamic feature in this demo is client-side.

---

## Important Limitations & Security Notes

- **localStorage is not a database.** Data lives per browser profile. There is
  **no** sync between users/devices/browsers, no server validation, and no
  backup. Clearing browser data wipes accounts and orders.
- **Demo authentication only.** Passwords are stored as a *simple non-cryptographic
  demo hash* in localStorage. This is explicitly **not** secure and must never
  be used in production. Sessions are plain JSON in web storage.
- **Static admin credentials** (`admin / Admin@123`) are demo-only and publicly
  documented by design.
- **No real payments.** Orders are never auto-marked Paid; admins update status
  manually. No WhatsApp/external messaging is involved in checkout.
- **Sample data is labeled.** Seeded users/orders are marked; testimonials are
  flagged `isDemoContent` and shown as *demo* on the public site.

## Recommended Production Path

1. **Backend & database** — migrate the data service to Supabase or Firebase
   (or Postgres + a custom API). The types in `src/types` map cleanly to tables;
   replace the `readData/writeData` calls in `lib/*-service` with SDK calls.
2. **Authentication** — server-side auth with proper password hashing
   (bcrypt/argon2), secure HTTP-only session cookies, email verification, and
   real password recovery. Replace the admin static credential with a real
   role-based RBAC check.
3. **Authorization** — enforce student/admin rules server-side (row-level
   security policies in Supabase work well).
4. **Payments** — integrate a gateway (Midtrans, XendIt, Stripe…) via server
   webhooks; keep the existing order statuses (`pending → awaiting_payment →
   paid → confirmed`) as the state machine.
5. **Media** — move article images to object storage; keep `imageUrl` as is.
