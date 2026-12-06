# StatTile

A big Bebas Neue number with a small unit and a status pill — numbers a parent cares about (pool length, kids per coach, lessons, money saved).

## Anatomy
`.stats` 2-column grid (gap `space-10`) of `.tile`s: `card`, `radius-22`, `shadow-card`. `.tile-head` (15/500 label + 18px icon in `teal`), `.big` (`stat-xl`, tabular figures, unit `small` 16px `muted`), `.tile-foot` with a StatusPill. `.big.md` drops to 40px for money.

## Rules
- Only numbers that help a decision — no decorative charts.
- The savings tile switches to `reward-soft` ground with `reward-ink` text and a solid `reward` pill.
