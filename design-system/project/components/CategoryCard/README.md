# CategoryCard

Three-up cards for the age groups — mascot picture, name, ages, end-of-season goal and spots left.

## States
- default: `card`, `radius-22`, `shadow-card`.
- selected (`aria-pressed="true"`): 2px `teal` border, `selected` fill and a 26px `teal` tick disc top-right.
- `.full`: `grey-bg`, picture greyscaled at 55%, `.s-full` pill. Still tappable — it opens the Drawer offering another time or the waitlist.

## Groups
| group | ages | goal | tokens |
|---|---|---|---|
| Starfish | 3–5 | 5 m float | `starfish` / `starfish-soft` |
| Dolphins | 6–9 | 25 m swim | `dolphins` / `dolphins-soft` |
| Sharks | 10–14 | 100 m laps | `sharks` / `sharks-soft` |

## Consumer provides
An `aria-label` that reads the whole card ("Dolphins, ages 6–9, 2 spots left").
