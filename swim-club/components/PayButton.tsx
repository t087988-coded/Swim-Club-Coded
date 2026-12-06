"use client";

import { kwd } from "@/lib/pricing";
import { PrimaryButton } from "./PrimaryButton";

/** The primary button on the Pay step: always states the exact amount. */
export function PayButton({
  amount,
  busy,
  blocked,
  missing,
  onPay,
}: {
  amount: number;
  busy: boolean;
  blocked: boolean;
  /** What still needs filling in, shown in place of the amount while blocked. */
  missing?: string;
  onPay: () => void;
}) {
  return (
    <PrimaryButton
      label={blocked && missing ? missing : `Pay ${kwd(amount)} KWD`}
      busy={busy}
      busyLabel={`Paying ${kwd(amount)} KWD…`}
      blocked={blocked}
      onClick={onPay}
    />
  );
}
