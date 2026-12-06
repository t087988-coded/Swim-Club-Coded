"use client";

import type { Season } from "@/lib/data";
import { kwd } from "@/lib/pricing";
import { Icon } from "./Icon";

/** A season as a list row: tinted icon, eyebrow, name, dates and price. Closed seasons can't be picked. */
export function SeasonCard({ season, selected, onSelect }: { season: Season; selected: boolean; onSelect: () => void }) {
  const thumb = (
    <span className="thumb" style={{ background: season.tint, color: season.ink }}>
      <Icon name={season.icon} size={28} />
    </span>
  );

  if (!season.open) {
    return (
      <div className="row closed">
        {thumb}
        <span className="row-body">
          <span className="eyebrow" style={{ color: "var(--muted)" }}>
            {season.eyebrow}
          </span>
          <span className="row-title" style={{ color: "var(--ink-2)" }}>
            {season.name}
          </span>
          <span className="row-meta">
            <span>
              <Icon name="calendar" size={16} />
              {season.opensNote}
            </span>
          </span>
        </span>
      </div>
    );
  }

  return (
    <button type="button" className="row" aria-pressed={selected} onClick={onSelect}>
      {thumb}
      <span className="row-body">
        <span className="eyebrow">{season.eyebrow}</span>
        <span className="row-title">{season.name}</span>
        <span className="row-meta">
          <span>
            <Icon name="calendar" size={16} />
            {season.dates}
          </span>
          <span>
            <b style={{ color: "var(--ink)", fontWeight: 600 }}>{kwd(season.price)} KWD</b>&nbsp;/ child
          </span>
        </span>
      </span>
      <span className="chev">
        <Icon name={selected ? "check" : "chevron"} size={18} />
      </span>
    </button>
  );
}
