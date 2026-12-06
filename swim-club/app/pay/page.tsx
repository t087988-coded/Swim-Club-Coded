"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { seasonById } from "@/lib/data";
import { useStepGuard } from "@/lib/flow";
import { quote } from "@/lib/pricing";
import { useEnrollment, type PayMethod } from "@/components/EnrollmentProvider";
import { Field } from "@/components/Field";
import { Icon, type IconName } from "@/components/Icon";
import { PayButton } from "@/components/PayButton";
import { StepScreen } from "@/components/StepScreen";
import { TotalsBar } from "@/components/TotalsBar";

const METHODS: { id: PayMethod; title: string; detail: string; icon: IconName }[] = [
  { id: "knet", title: "KNET", detail: "Kuwait debit card", icon: "card" },
  { id: "card", title: "Visa or Mastercard", detail: "Credit or debit", icon: "card" },
  { id: "apple", title: "Apple Pay", detail: "Pay with Face ID", icon: "phone" },
];

/** Demo only: this number always gets "declined", so the error state can be tried. */
const DECLINE_TEST_NUMBER = "99999999";

const digits = (s: string) => s.replace(/\D/g, "");

export default function PayPage() {
  const ready = useStepGuard("/pay");
  const router = useRouter();
  const { state, update } = useEnrollment();
  const [busy, setBusy] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  if (!ready) return null;

  const season = seasonById(state.season)!;
  const q = quote(season.price, state.children.length);
  const phone = digits(state.phone);
  const nameError = !state.parentName.trim() ? "Add your first name" : null;
  const phoneError = phone.length !== 8 ? "Kuwait mobile numbers have 8 digits" : null;
  const blocked = Boolean(nameError || phoneError);

  const pay = () => {
    if (busy) return;
    if (blocked) {
      setShowErrors(true);
      (nameError ? nameRef : phoneRef).current?.focus();
      return;
    }
    setDeclined(false);
    setBusy(true);
    // Stand-in for a payment provider round trip. No money moves.
    window.setTimeout(() => {
      if (phone === DECLINE_TEST_NUMBER) {
        setBusy(false);
        setDeclined(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      update({
        confirmation: {
          ref: `SC-${Math.floor(10000 + Math.random() * 90000)}`,
          total: q.total,
          phone,
          children: state.children,
        },
      });
      router.replace("/done");
    }, 1600);
  };

  return (
    <StepScreen
      step={5}
      backTo="/discount"
      footer={
        <>
          <TotalsBar price={season.price} children={state.children.length} />
          <PayButton amount={q.total} busy={busy} blocked={blocked} missing="Add name and mobile to pay" onPay={pay} />
        </>
      }
    >
      <div>
        <h1 className="h1">
          Almost <b>done</b>
        </h1>
        <p className="lead" style={{ marginTop: 6 }}>
          We text your confirmation and class reminders to this number.
        </p>
      </div>

      {declined && (
        <div className="notice n-err" role="alert">
          <Icon name="alert" size={22} />
          <div>
            <div className="ttl">Payment didn&apos;t go through</div>
            <div className="txt">Your bank declined it. No money was taken. Tap Pay to try again, or choose another way to pay.</div>
          </div>
        </div>
      )}

      <div className="card">
        <Field
          ref={nameRef}
          id="parent-name"
          label="Your first name"
          autoComplete="given-name"
          autoCapitalize="words"
          enterKeyHint="next"
          value={state.parentName}
          error={showErrors ? nameError : null}
          onChange={(e) => update({ parentName: e.target.value })}
        />
        <Field
          ref={phoneRef}
          id="phone"
          label="Mobile"
          prefix="+965"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="5555 1234"
          maxLength={9}
          value={state.phone}
          hint="We text the confirmation here."
          error={showErrors ? phoneError : null}
          onChange={(e) => update({ phone: e.target.value })}
        />
      </div>

      <section className="section" aria-labelledby="method-title">
        <h2 className="sec-title" id="method-title">
          How to pay?
        </h2>
        <div role="radiogroup" aria-labelledby="method-title" className="opt-list">
          {METHODS.map((m) => {
            const on = state.method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className="row"
                role="radio"
                aria-checked={on}
                style={{ minHeight: 68 }}
                onClick={() => update({ method: m.id })}
              >
                <span className="thumb" style={{ width: 48, height: 48, borderRadius: 14, background: "var(--teal-soft)", color: "var(--teal-deep)" }}>
                  <Icon name={m.icon} size={26} />
                </span>
                <span className="row-body">
                  <span className="row-title" style={{ fontSize: 16 }}>
                    {m.title}
                  </span>
                  <span className="row-meta">{m.detail}</span>
                </span>
                <span className="radio">
                  <i />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <p className="secure">
        <Icon name="lock" size={16} />
        Demo checkout — no card details are asked for and no money moves.
      </p>
    </StepScreen>
  );
}
