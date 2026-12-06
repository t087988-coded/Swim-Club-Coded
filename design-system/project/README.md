# Swim Club

A calm, fast enrollment system for a children's swim club — built for a parent on a phone with one free hand and about thirty seconds.

Extracted from the Swim Club enrollment prototype (`swim-club.html`, a 390 × 844 phone flow) and its references brief. It is light-only by choice: the pool palette is meant to feel like daylight water.

## Who it's for

A parent signing one or more children up for swim class without calling the club, often with a toddler pulling at a sleeve. Everything follows from that:

- **One obvious next step per screen.** One primary pill button, full width, in a sticky footer.
- **Big text, big targets.** Nothing tappable under 44px (`tap-min`); primary buttons are 58px.
- **Ask for the minimum.** A child's first name is the only required field; school, grade and health notes sit under "(optional)".
- **The discount is a reward, not fine print.** It appears before payment, in orange, with the money saved spelled out.

## Voice

Plain, warm, short. Talk to the parent as "you" and about "your kids". Say what happens next.

| Do | Don't |
|---|---|
| "Let's get your kids **swimming**" | "Welcome to our enrollment portal" |
| "Just a first name is enough." | "Please complete all required fields." |
| "Payment didn't go through. Your bank declined it. **No money was taken.**" | "Error 402: transaction failed." |
| "Add a 2nd child — save 10%" | "Multi-child discount terms apply." |
| "You're enrolled!" | "Registration successful." |

- Headlines are sentence case, light (300) with **one bold word** — the word that matters ("Who's **swimming?**", "Check and **save**").
- Section titles are Bebas Neue, short questions: "Which days?", "What time?", "Which group?".
- Errors always say whether money moved and the one thing to do.
- Money: three decimals + "KWD" (`45.000 KWD`), tabular figures. Steps: "Step 2 of 5". Ages: "Ages 6–9" with an en dash.

## Visual foundations

### Colour
Three families, each with one job:

- **Pool teal** (`teal`, `teal-deep`, `teal-soft`, `teal-mist`) — the brand and every "this is selected / go" signal. White on `teal` is 4.85:1.
- **Calm neutrals** (`ground`, `card`, `ink`, `ink-2`, `muted`, `line`) — a soft grey-blue page with white cards. Separation comes from white on `ground` plus a barely-there `shadow-card`, not from borders.
- **Reward orange** (`flame`, `reward`, `reward-ink`, `reward-soft`, `reward-edge`) — only for the family discount and the focus ring. If it's orange, it saves you money.

Status colours stay quiet and paired as text-on-tint: `ok`/`ok-soft` (spots left, success), `idea`/`idea-soft` (neutral facts), `err`/`err-soft` (payment failed), `disabled-ink`/`grey-chip` (full). Each group, shift and season has its own tint pair (`starfish`, `morning-soft`, `winter-soft`…) for thumbnails only.

Contrast notes (checked): body text pairs all pass 4.5:1 — `muted` is the floor (4.66:1 on `ground`). Flagged from the source: white on `flame` is 3.24:1, so it is used only on the 22px discount numeral and icons; `ok-solid` with white (4.37:1) is icon-only; `line-2` (1.64:1) radio rings rely on the teal fill when checked.

### Type
- **Outfit** (Google Fonts, 300–700) for everything you read. Headlines run light (300) and large; titles and buttons 600.
- **Bebas Neue** (Google Fonts) for numbers and section titles — big stats (`stat-xl` 54px), totals, step and discount discs. Units sit beside numbers in 16px Outfit `muted`.

### Shape and space
Everything is soft. Pills (`radius-pill`) for anything you press; rows `radius-20`, tiles and notices `radius-22`, cards `radius-24`, the curved hero sheet `radius-36`. Page gutter `space-20`; cards pad `space-16`; grids gap `space-10`. The app is one column, max `column-max` (480px).

### Motion
Short and functional: button press scales to .98; drawers slide up 280ms; toasts rise 250ms; skeletons shimmer; the hero swimmer bobs gently. Everything stops under `prefers-reduced-motion`.

### Focus
A 3px `flame` outline with 2px offset on every button and field — visible on teal and white alike.

## Patterns from the three references

| Borrowed from | What it became |
|---|---|
| A healthcare app (Dribbble) | The muted pool-teal palette, light big headings, pill buttons. (The reference's round arrow disc at the end of the button was dropped: parents read it as a slide-to-confirm control. The primary button is a plain centred label with a small arrow.) |
| A yoga app (Dribbble) | The illustrated hero with a curved sheet, category cards for age groups, list rows with thumbnail + chevron. |
| A fitness app (Dribbble) | Big-number stat tiles with a unit and status pill; its orange became the family-discount colour. |

Borrow, don't copy: no logos, names, photos or whole screens from the references.

## The flow

Browse seasons → Pick days, time and group → Add children → Review (discount) → Pay → Done. Every step has a StepHeader and one primary Button. Required states: **loading** (Skeleton on seasons), **full** (CategoryCard `.full` → Drawer with other times or waitlist), **error** (Notice `.n-err` on payment), **empty** (EmptyState when every child is removed).

Family discount: 2 children 10% off, 3 or more 15% off — shown as a `.n-reward` Notice on the Enroll step, a struck-through TotalsBar, and its own orange line on Review.

## Iconography

Line icons on a 24px grid, 2px round-cap strokes (2.2–2.8 for small arrows and checks), drawn in `currentColor` in the app. Sizes: 16px in meta lines, 18px in tile heads and chevrons, 22px in round buttons and notices, 26–28px in thumbnails. Group mascots (star, fish, fin) are filled shapes on their tint. No emoji. See the Icons, Mascots, Logos and Illustrations asset groups.

## Logo

There is no formal logo. The app uses a glyph — two wave lines and a swimmer's arm and head — in a translucent white disc on teal, next to "Swim Club" in Outfit 600. `Logos/swim-club-mark.svg` is that glyph on a solid `teal` disc; `swim-club-glyph-ink.svg` is the bare glyph in `ink`.

## Not extracted

- No font files: both faces load from Google Fonts.
- Components are a stylesheet (`components/bundle.css`, the prototype's own CSS bound to these tokens) with static HTML previews — there is no React library in the source.
- The admin "Club enrollments" view and the confetti on the Done screen were left out.
