# Button

The pill button family: one primary pill per screen, plus ghost, dashed "add" and plain link buttons.

## When to use
- **`.btn-primary`** — the single next step, full width in the sticky footer. Label says what happens ("Continue", "Pay 81.000 KWD"), written as `<span>label</span>` followed by the 20px `arrow` icon. The label is centred and there is no round disc at the end: an arrow in a disc read as a slide-to-confirm control, so the button must look like something you tap. Never two primaries on one screen.
- **`aria-disabled="true"`** — keep it tappable so a tap can reveal the missing field errors; label says what is missing; drop the arrow while blocked. Use `disabled` only while busy.
- **`.busy`** (with `disabled`) — centred spinner + "Paying …" while a payment runs; background `teal-deep`.
- **`.btn-ghost`** — secondary action inside a card or drawer (Add another child, Join waitlist). 2px `teal` border, `teal-deep` text.
- **`.add-child`** — dashed pill for adding a repeatable item; may carry a `.save-tag` in `reward`.
- **`.link-btn`** — tertiary, text-only ("Change", "Not now"); still 44px tall.

## Specs
Primary 58px (`button-height`), `radius-pill`, 17/600 text centred, 8px gap to a 20px arrow, soft lift `0 4px 14px` ink at 16% (none while blocked). Hover `teal-deep`, press scales to .98. Focus: 3px `flame` ring, 2px offset.

## Consumer provides
The label, the icon SVGs (see Icons), and the click handler. Buttons inherit `font` and reset borders via the base rules in bundle.css.
