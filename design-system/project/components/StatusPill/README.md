# StatusPill

Small uppercase pill (12/700, 0.5px tracking) that states a status next to a number or a choice.

## Variants
| class | colours | use |
|---|---|---|
| `.s-ok` | `ok` on `ok-soft` | 3+ spots left, good news |
| `.s-low` | `reward-ink` on `reward-soft` | 1–2 spots left, warm, urgency |
| `.s-full` | `disabled-ink` on `grey-chip` | group is full |
| `.s-idea` | `idea` on `idea-soft` | neutral fact ("Small group", "3 a week") |
| `.s-teal` | `teal-deep` on `teal-soft` | brand-quiet fact |
| reward solid | `on-brand` on `reward` | discount amount |

Spots rule from the source: 0 → Full, ≤2 → `.s-low`, else `.s-ok`, written "N left".
