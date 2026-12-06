# Field

Large, soft text input with a label above, an optional hint and an inline error below.

## Anatomy
`.lbl` (14/500 `ink-2`, 6px gap) → `.field` (54px, `radius-16`, 2px `line` border, `ground` fill, 16px text) → `.hint` (13px `muted`) or `.f-err` (14/500 `err` with a 16px alert icon).

## States
- focus: `teal` border, `card` fill (no outline; the border is the ring).
- invalid (`aria-invalid="true"`): `err-edge` border, `err-soft` fill; focused invalid uses `err-solid`.
- phone: `.phone-row` with a `.prefix` chip (`teal-soft`, "+965").

## Rules
Errors appear only after the field is left empty or the parent taps the primary button. Messages say what to do: "Add your child's first name", "Kuwait mobile numbers have 8 digits". Ask for the minimum: a child's first name is the only required field; school, grade and health notes sit under an "(optional)" toggle.
