/** Spots rule from the design system: 0 → Full, 1–2 → warm "low", else green. */
export function SpotsPill({ spots }: { spots: number }) {
  if (spots <= 0) return <span className="status s-full">Full</span>;
  return <span className={`status ${spots <= 2 ? "s-low" : "s-ok"}`}>{spots} left</span>;
}
