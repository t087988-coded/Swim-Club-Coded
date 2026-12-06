# Drawer

Bottom sheet over a scrim, used when a choice needs a decision without leaving the screen — e.g. a full group.

`card`, top corners `radius-30`, max width `column-max`, a 48×5 `line-2` handle, slide-up 280ms. Heading in `drawer-title` (light, one bold word). Content: a short lead, an `.opt-list` of ListRows (disabled when also full) and one ghost action (waitlist). Scrim `rgba(20,48,63,.45)`; tap scrim or "Not now" to close. Focus moves to the first enabled option on open.
