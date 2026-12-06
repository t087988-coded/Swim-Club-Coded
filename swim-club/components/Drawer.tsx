"use client";

import { useEffect, useRef } from "react";

/** Bottom sheet over a scrim. Escape or a tap on the scrim closes it; focus moves in and returns on close. */
export function Drawer({ open, onClose, labelledBy, children }: { open: boolean; onClose: () => void; labelledBy: string; children: React.ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const first = sheet.current?.querySelector<HTMLElement>("button:not(:disabled), input, [href]");
    first?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="drawer-wrap">
      <div className="scrim" onClick={onClose} />
      <div ref={sheet} className="drawer" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        <span className="handle" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
