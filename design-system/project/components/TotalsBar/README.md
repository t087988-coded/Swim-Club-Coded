# TotalsBar

Price summary shown before payment: the old price struck through, the new total in Bebas, and the saving in `reward`.

- Sticky footer form: `.totals` (`count` 15px `ink-2`, `.strike` `muted`, `.total` `total-bar`) + `.saving-line` (14/600 `reward`, centred).
- Review form: `.line.sub` subtotal, `.line.disc` discount in `reward` with a `.mini-tag`, `.line.tot` with the `total` style.

Money is always three decimals + "KWD", tabular figures. The family discount is its own orange line — never folded into the total.
