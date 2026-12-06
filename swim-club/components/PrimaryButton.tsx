"use client";

import { Icon } from "./Icon";

export interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
  /** Looks disabled but stays tappable, so a tap can point at what's missing. */
  blocked?: boolean;
  busy?: boolean;
  busyLabel?: string;
  type?: "button" | "submit";
}

/** The single next step on a screen: full-width teal pill, label centred with a small arrow (a tap button, not a slider). */
export function PrimaryButton({ label, onClick, blocked, busy, busyLabel, type = "button" }: PrimaryButtonProps) {
  if (busy) {
    return (
      <button type="button" className="btn-primary busy" disabled aria-live="polite">
        <svg className="spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 9 9" />
        </svg>
        <span>{busyLabel ?? label}</span>
      </button>
    );
  }
  return (
    <button type={type} className="btn-primary" aria-disabled={blocked || undefined} onClick={onClick}>
      <span>{label}</span>
      {!blocked && <Icon name="arrow" size={20} />}
    </button>
  );
}
