"use client";

import { useRouter } from "next/navigation";
import { STEPS } from "@/lib/flow";
import { Icon } from "./Icon";

/** Sticky header: round back button, step name, "Step X of 5" and the five-segment progress bar. */
export function StepHeader({ step, backTo }: { step: number; backTo: string }) {
  const router = useRouter();
  return (
    <header className="top">
      <div className="top-row">
        <button type="button" className="round" aria-label="Back" onClick={() => router.push(backTo)}>
          <Icon name="back" size={22} />
        </button>
        <div className="step-label">{STEPS[step - 1].label}</div>
        <div className="step-count">
          Step {step} of {STEPS.length}
        </div>
      </div>
      <div className="progress" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s.path} className={i < step ? "on" : undefined} />
        ))}
      </div>
    </header>
  );
}

/** Page frame for steps 2–5: header, scrolling content, sticky footer with the one primary action. */
export function StepScreen({ step, backTo, footer, children }: { step: number; backTo: string; footer: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <StepHeader step={step} backTo={backTo} />
      <main>{children}</main>
      <footer className="foot">{footer}</footer>
    </>
  );
}
