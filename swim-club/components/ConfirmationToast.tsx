"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";

export type ToastTone = "ok" | "reward" | "err";

export interface ToastProps {
  tone?: ToastTone;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const TONE_ICON: Record<ToastTone, IconName> = { ok: "check", reward: "gift", err: "alert" };

/** One short-lived dark message with a coloured icon disc and an optional action. */
export function ConfirmationToast({ tone = "ok", message, actionLabel, onAction }: ToastProps) {
  return (
    <div className={`toast t-${tone}`} role="status">
      <span className="t-ico">
        <Icon name={TONE_ICON[tone]} size={18} />
      </span>
      <span className="t-msg">{message}</span>
      {actionLabel && (
        <button type="button" className="t-act" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

interface Item extends ToastProps {
  id: number;
}

const ToastContext = createContext<((t: ToastProps) => void) | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const next = useRef(0);

  const dismiss = useCallback((id: number) => setItems((list) => list.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (t: ToastProps) => {
      const id = ++next.current;
      // One message at a time: the newest replaces the last, so toasts never cover the form.
      setItems([{ ...t, id }]);
      window.setTimeout(() => dismiss(id), t.actionLabel ? 5000 : 3200);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toasts" aria-live="polite">
        {items.map((t) => (
          <ConfirmationToast
            key={t.id}
            {...t}
            onAction={() => {
              t.onAction?.();
              dismiss(t.id);
            }}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast must be used inside ToastProvider");
  return show;
}
