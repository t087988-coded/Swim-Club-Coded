# Swim Club — enrollment website

A phone-first Next.js site where a parent enrolls their children in swim class: **seasons → days, time & group → children → discount → pay → confirmation**. Built on the Swim Club design system in `../design-system`.

No database, login, real payments or git yet. Progress is kept in the browser tab (sessionStorage) so a refresh doesn't lose it.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. To try it on your phone, use the "Network" address `next dev` prints (same Wi-Fi).

## Try these

- **Full group:** Winter → Weekdays → Morning → tap **Dolphins** (full) to get the drawer with other times or the waitlist.
- **Family discount:** 2 children take 10% off, 3 or more take 15% off (`lib/pricing.ts`).
- **Declined payment:** pay with mobile **9999 9999** to see the "Payment didn't go through" state. Any other 8-digit number succeeds.

## Where things are

| Path | What |
|---|---|
| `app/page.tsx` | Step 1 — seasons (hero, loading skeleton) |
| `app/plan/page.tsx` | Step 2 — days (period), time (shift), group |
| `app/children/page.tsx` | Step 3 — how many children and their names |
| `app/discount/page.tsx` | Step 4 — review with the family discount |
| `app/pay/page.tsx` | Step 5 — contact and payment method (demo) |
| `app/done/page.tsx` | Confirmation |
| `components/` | Reusable pieces (see below) |
| `lib/data.ts` | Seasons, times, groups, prices and spots left |
| `lib/pricing.ts` | Discount rules and KWD formatting |
| `lib/flow.ts` | Step order; sends a parent back if they skip ahead |
| `app/styles/tokens.css`, `bundle.css` | Copied from the design system — change them there first |

## Components

- `SeasonCard` — season row (open / selected / coming soon)
- `Chip` — tappable choice: big pill (days, time) or mini chip (a child's group)
- `ChildStepper` — − / + for how many children
- `DiscountBadge` — family discount as a banner, small tag or "save 10%" tag; `SiblingNudge` for one child
- `PayButton` — pay button with the exact amount and busy state, built on `PrimaryButton`
- `ConfirmationToast` — short dark message with optional Undo; `ToastProvider` / `useToast` to show one
- Also: `GroupCard`, `ChildCard`, `Field`, `Drawer`, `TotalsBar` / `TotalsBreakdown`, `StepScreen` / `StepHeader`, `SpotsPill`, `Icon` / `Mascot`, `EnrollmentProvider`
