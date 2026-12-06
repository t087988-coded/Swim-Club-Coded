"use client";

import type { Group } from "@/lib/data";
import { Icon, Mascot } from "./Icon";
import { SpotsPill } from "./StatusPill";

/** Age-group card: mascot, name, ages, end-of-season goal and spots left. A full card stays tappable (it opens other options). */
export function GroupCard({ group, spots, selected, onSelect }: { group: Group; spots?: number; selected: boolean; onSelect: () => void }) {
  const full = spots === 0;
  const label = `${group.name}, ages ${group.ages}${spots === undefined ? "" : full ? ", full" : `, ${spots} spots left`}`;
  return (
    <button type="button" className={`cat${full ? " full" : ""}`} aria-pressed={selected} aria-label={label} onClick={onSelect}>
      <span className="pic" style={{ background: `var(--${group.id}-soft)`, color: `var(--${group.id})` }}>
        <Mascot group={group.id} size={group.id === "starfish" ? 44 : 48} />
      </span>
      {selected && (
        <span className="tick">
          <Icon name="check" size={18} />
        </span>
      )}
      <span className="nm">{group.name}</span>
      <span className="ag">Ages {group.ages}</span>
      <span className="goal">
        {group.goal}
        <small>{group.goalUnit}</small>
      </span>
      {spots !== undefined && <SpotsPill spots={spots} />}
    </button>
  );
}
