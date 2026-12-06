# ListRow

A tappable white row with a coloured thumbnail, eyebrow, title, meta line and a round chevron — for seasons, class times and payment methods.

## States
- default: `card`, `radius-20`, `shadow-card`, min 76px (`row-height`).
- selected (`aria-pressed="true"` or `role="radio"` + `aria-checked="true"`): 2px `teal` border, `selected` fill, chevron disc turns `teal` with a check.
- `.closed`: not open yet — `grey-bg`, dashed `line-2` border, no chevron, eyebrow "Coming soon" in `muted`.
- disabled (in the drawer): `grey-bg`, not-allowed cursor.

## Anatomy
`.thumb` 60px `radius-16` tinted by the item (season/shift soft token + its icon colour), `.row-body` with `.eyebrow`, `.row-title` (17/600), `.row-meta` (13px `muted`, 16px icons), `.chev` 36px `ground` disc. Payment rows swap the chevron for `.radio`.

## Consumer provides
The tint pair, icon, copy and selection state. Use a `<button>`; a closed row is a `<div>`.
