import { kwd, quote, percent } from "@/lib/pricing";
import { DiscountBadge } from "./DiscountBadge";

/** Compact price summary for a sticky footer: old price struck through, new total, saving in orange. */
export function TotalsBar({ price, children }: { price: number; children: number }) {
  const q = quote(price, children);
  return (
    <>
      <div className="totals">
        <span className="count">
          {children} {children === 1 ? "child" : "children"}
        </span>
        <span className="amt">
          {q.discount > 0 && <span className="strike">{kwd(q.subtotal)}</span>}
          <span className="total">
            {kwd(q.total)} <small>KWD</small>
          </span>
        </span>
      </div>
      {q.discount > 0 && <p className="saving-line">You save {kwd(q.discount)} KWD with the family discount</p>}
    </>
  );
}

/** The full breakdown for the Discount step: subtotal, the discount as its own orange line, then the total. */
export function TotalsBreakdown({ price, children }: { price: number; children: number }) {
  const q = quote(price, children);
  return (
    <>
      <div className="line sub">
        <span>Subtotal</span>
        <span>{kwd(q.subtotal)} KWD</span>
      </div>
      {q.discount > 0 && (
        <div className="line disc">
          <span>
            Family discount
            <DiscountBadge children={children} variant="tag" />
          </span>
          <span>−{kwd(q.discount)} KWD</span>
        </div>
      )}
      <div className="hr" />
      <div className="line tot" style={{ alignItems: "baseline" }}>
        <b>Total</b>
        <strong>{kwd(q.total)} KWD</strong>
      </div>
      {q.discount > 0 && (
        <span className="visually-hidden">
          Includes {percent(q.rate)} family discount.
        </span>
      )}
    </>
  );
}
