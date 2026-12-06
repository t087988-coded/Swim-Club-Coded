"use client";

import { MAX_CHILDREN } from "@/lib/data";
import { DiscountBadge } from "./DiscountBadge";
import { Icon } from "./Icon";

/** − / + control for how many children to enroll, with the next discount step beside it. */
export function ChildStepper({ count, onChange, min = 1, max = MAX_CHILDREN }: { count: number; onChange: (n: number) => void; min?: number; max?: number }) {
  return (
    <div className="card stepper">
      <div className="stepper-text">
        <b id="stepper-label">How many children?</b>
        <span className="stepper-hint">
          {count >= 3 ? "Best price: 15% off everyone" : <>Next one saves <DiscountBadge children={count} variant="save" /></>}
        </span>
      </div>
      <div className="stepper-ctrl" role="group" aria-labelledby="stepper-label">
        <button type="button" className="round" aria-label="One fewer child" disabled={count <= min} onClick={() => onChange(count - 1)}>
          <Icon name="minus" size={22} />
        </button>
        <output className="stepper-num" aria-live="polite">
          {count}
        </output>
        <button type="button" className="round round-teal" aria-label="One more child" disabled={count >= max} onClick={() => onChange(count + 1)}>
          <Icon name="plus" size={22} />
        </button>
      </div>
    </div>
  );
}
