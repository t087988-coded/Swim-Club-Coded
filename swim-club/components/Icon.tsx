// Line icons from the design system (24px grid, round caps), drawn in currentColor.
const ICONS = {
  alert: { w: 2.2, d: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>' },
  arrow: { w: 2.4, d: '<path d="M5 12h14M13 6l6 6-6 6"/>' },
  back: { w: 2.4, d: '<path d="M15 18l-6-6 6-6"/>' },
  calendar: { w: 2, d: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>' },
  card: { w: 2, d: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>' },
  check: { w: 2.8, d: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' },
  chevron: { w: 2.4, d: '<path d="M9 6l6 6-6 6"/>' },
  clock: { w: 2, d: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
  close: { w: 2.2, d: '<path d="M6 6l12 12M18 6L6 18"/>' },
  down: { w: 2.4, d: '<path d="M6 9l6 6 6-6"/>' },
  flower: { w: 2, d: '<circle cx="12" cy="10" r="2.5"/><path d="M12 7.5c0-3 3-4 3-1.5s-3 4-3 4M12 7.5c0-3-3-4-3-1.5s3 4 3 4M14.5 10c3 0 4 3 1.5 3s-4-3-4-3M9.5 10c-3 0-4 3-1.5 3s4-3 4-3M12 12.5V21M12 18c-2-2-4-2-5-1M12 17c2-2 4-2 5-1"/>' },
  gift: { w: 2, d: '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H8a2.5 2.5 0 1 1 0-5c3 0 4 5 4 5zM12 7h4a2.5 2.5 0 1 0 0-5c-3 0-4 5-4 5z"/>' },
  kids: { w: 2, d: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c0-3.5 2.5-5.5 5.5-5.5s5.5 2 5.5 5.5M14 20c0-2.6 1.4-4.5 3.5-4.5S21 17.4 21 20"/>' },
  lanes: { w: 2, d: '<path d="M4 4v16M20 4v16M12 4v3M12 10.5v3M12 17v3"/>' },
  lock: { w: 2, d: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>' },
  minus: { w: 2.6, d: '<path d="M5 12h14"/>' },
  moon: { w: 2, d: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>' },
  next: { w: 2.4, d: '<path d="M6 7l5 5-5 5M13 7l5 5-5 5"/>' },
  person: { w: 2, d: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/>' },
  phone: { w: 2, d: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>' },
  plus: { w: 2.6, d: '<path d="M12 5v14M5 12h14"/>' },
  ruler: { w: 2, d: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>' },
  snow: { w: 2, d: '<path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>' },
  sun: { w: 2, d: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' },
  sunrise: { w: 2, d: '<path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/>' },
  temperature: { w: 2, d: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>' },
  timer: { w: 2, d: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>' },
  waves: { w: 2, d: '<path d="M2 12c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/>' },
  logo: { w: 2.2, d: '<path d="M2 15c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M2 19.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="15" cy="6" r="2.2"/><path d="M6 11l4-4 3 2.5"/>' },
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  const icon = ICONS[name];
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={icon.w}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icon.d }}
    />
  );
}

/** Group mascots: filled shapes drawn in currentColor. */
export function Mascot({ group, size = 44 }: { group: "starfish" | "dolphins" | "sharks"; size?: number }) {
  if (group === "starfish")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.2-4.4 6.8-.5z" />
      </svg>
    );
  if (group === "dolphins")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M2.5 12c2.8-4.6 8.4-5.8 13-3l5-3.5v13l-5-3.5c-4.6 2.8-10.2 1.6-13-3z" />
        <circle cx="7.5" cy="11" r="1.1" fill="#fff" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 16L13 4c.5 5 3 9 7 12z" fill="currentColor" />
      <path d="M2 20c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
    </svg>
  );
}
