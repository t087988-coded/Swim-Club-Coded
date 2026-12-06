# ChildCard

One card per child on the Enroll step: number disc, name, remove button, first-name Field, group MiniChips and an "(optional)" collapsible.

`card`, `radius-24`, 16px padding, 14px gap. `.num` is a 34px `teal` disc with a Bebas number; the title updates as the name is typed. `.more` toggles a `.collapse` (grid-rows animation) holding school, grade and "Anything the coach should know?". Followed by the dashed `.add-child` button with its "save 10%" tag; removing every child shows the EmptyState.
