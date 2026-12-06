// Family discount: 2 children 10% off, 3 or more 15% off.
export function discountRate(children: number): number {
  if (children >= 3) return 0.15;
  if (children === 2) return 0.1;
  return 0;
}

export interface Quote {
  subtotal: number;
  rate: number;
  discount: number;
  total: number;
}

export function quote(pricePerChild: number, children: number): Quote {
  const subtotal = pricePerChild * children;
  const rate = discountRate(children);
  // Work in fils (1/1000 KWD) to avoid floating-point drift.
  const discount = Math.round(subtotal * rate * 1000) / 1000;
  return { subtotal, rate, discount, total: Math.round((subtotal - discount) * 1000) / 1000 };
}

/** 45 → "45.000" (Kuwaiti dinar uses three decimals). */
export const kwd = (n: number) => n.toFixed(3);

export const percent = (rate: number) => `${Math.round(rate * 100)}%`;

/** The nudge for the next discount step, or null when the top tier is reached. */
export function nextDiscountHint(children: number): { nth: string; rate: number } | null {
  if (children === 1) return { nth: "2nd", rate: 0.1 };
  if (children === 2) return { nth: "3rd", rate: 0.15 };
  return null;
}
