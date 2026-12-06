import { discountRate, nextDiscountHint, percent } from "@/lib/pricing";
import { Icon } from "./Icon";

/**
 * The family discount, always shown as a reward in orange.
 * - "notice": the unlocked banner with the flame disc (-10%).
 * - "tag": a small solid pill, e.g. next to a total line.
 * - "save": the uppercase "save 10%" tag on the add-a-child control.
 */
export function DiscountBadge({ children, variant = "notice" }: { children: number; variant?: "notice" | "tag" | "save" }) {
  const rate = variant === "save" ? (nextDiscountHint(children)?.rate ?? 0) : discountRate(children);
  if (rate === 0) return null;

  if (variant === "save") return <span className="save-tag">save {percent(rate)}</span>;
  if (variant === "tag") return <span className="mini-tag">-{percent(rate)}</span>;

  const next = nextDiscountHint(children);
  return (
    <div className="notice n-reward" role="status">
      <span className="disc-dot">-{percent(rate)}</span>
      <div>
        <div className="ttl">Family discount unlocked!</div>
        <div className="txt">
          {percent(rate)} off {children === 2 ? "both children" : `all ${children} children`}.
          {next ? ` Add a ${next.nth} for ${percent(next.rate)} off.` : ""}
        </div>
      </div>
    </div>
  );
}

/** Shown while only one child is added: the discount is a reward worth knowing about up front. */
export function SiblingNudge() {
  return (
    <div className="notice n-info">
      <span className="gift">
        <Icon name="gift" size={22} />
      </span>
      <div style={{ fontSize: 15, lineHeight: 1.4 }}>
        <b style={{ fontWeight: 600 }}>Siblings save.</b> Add a 2nd child for 10% off, 3 or more for 15% off.
      </div>
    </div>
  );
}
