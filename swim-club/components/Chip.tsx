"use client";

import { Icon, type IconName } from "./Icon";

interface ChipProps {
  title: string;
  detail?: string;
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  /** "pill": big two-up choice with an icon dot (days, time). "mini": compact three-up chip (a child's group). */
  variant?: "pill" | "mini";
  icon?: IconName;
  /** Tint for the icon dot while not selected. */
  tint?: { bg: string; ink: string };
  /** Right-aligned status, e.g. spots left. */
  status?: React.ReactNode;
}

/** A tappable choice. Selected chips get a teal border; the pill's dot turns teal with a tick. */
export function Chip({ title, detail, selected, onSelect, disabled, variant = "pill", icon = "calendar", tint, status }: ChipProps) {
  if (variant === "mini") {
    return (
      <button type="button" className="mini" aria-pressed={selected} disabled={disabled} onClick={onSelect}>
        <b>{title}</b>
        {detail && <span>{detail}</span>}
      </button>
    );
  }
  return (
    <button type="button" className="pill-opt" aria-pressed={selected} disabled={disabled} onClick={onSelect}>
      <span className="dot" style={!selected && tint ? { background: tint.bg, color: tint.ink } : undefined}>
        <Icon name={selected ? "check" : icon} size={selected ? 18 : 20} />
      </span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <b>{title}</b>
        {detail && <span>{detail}</span>}
      </span>
      {status}
    </button>
  );
}
