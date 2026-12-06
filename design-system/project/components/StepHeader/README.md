# StepHeader

Sticky white header for every step: round back button, step name, "Step X of 5" and a five-segment progress bar.

## When to use
On every screen of the five-step enrollment flow (Browse → Pick → Enroll → Discount/Review → Pay). Hidden on the hero (step 1) and the Done screen.

## Anatomy
- `.top` > `.top-row`: `.round` 44px back button (`ground` disc), `.step-label` (18/500), `.step-count` pushed right (14/500, `muted`).
- `.progress`: five `<span>`s, 5px tall, `radius-3`, `line` when empty and `teal` (`.on`) up to the current step.

## Consumer provides
The step label and index; `aria-label="Back"` on the round button. The bar is decorative (`aria-hidden`) because the count is written out.
