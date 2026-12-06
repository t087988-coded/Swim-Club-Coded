"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { groupById, periodById, seasonById, shiftById } from "@/lib/data";
import { useStepGuard } from "@/lib/flow";
import { kwd } from "@/lib/pricing";
import { useEnrollment } from "@/components/EnrollmentProvider";
import { useToast } from "@/components/ConfirmationToast";
import { Icon } from "@/components/Icon";

const prettyPhone = (d: string) => `+965 ${d.slice(0, 4)} ${d.slice(4)}`;

export default function DonePage() {
  const ready = useStepGuard("/done");
  const router = useRouter();
  const toast = useToast();
  const { state, reset } = useEnrollment();
  const announced = useRef(false);
  const c = state.confirmation;

  useEffect(() => {
    if (!ready || !c || announced.current) return;
    announced.current = true;
    toast({ tone: "ok", message: `Payment received: ${kwd(c.total)} KWD` });
  }, [ready, c, toast]);

  if (!ready || !c) return null;
  const season = seasonById(state.season)!;
  const period = periodById(state.period)!;
  const shift = shiftById(state.shift)!;

  return (
    <>
      <main>
        <div className="done-head">
          <div className="check-ring">
            <div>
              <Icon name="check" size={40} />
            </div>
          </div>
          <h1>
            You&apos;re <b>enrolled!</b>
          </h1>
          <p className="lead">
            We texted the details to {prettyPhone(c.phone)}. See you at the pool on {season.dates.split(" – ")[0]}.
          </p>
        </div>

        <div className="card">
          {c.children.map((k) => {
            const g = groupById(k.group)!;
            return (
              <div key={k.id} className="kid-ok">
                <span className="ico">
                  <Icon name="check" size={20} />
                </span>
                <div>
                  <b>{k.name}</b>
                  <span>
                    {g.name} · {period.label} · {shift.label}
                  </span>
                </div>
              </div>
            );
          })}
          <div className="hr" />
          <div className="line sub">
            <span>{season.name}</span>
            <span>{shift.time}</span>
          </div>
          <div className="line tot" style={{ alignItems: "baseline" }}>
            <b>Paid</b>
            <strong>{kwd(c.total)} KWD</strong>
          </div>
          <div className="line sub">
            <span>Reference</span>
            <span className="ref">{c.ref}</span>
          </div>
        </div>
      </main>

      <footer className="foot">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            reset();
            router.push("/");
          }}
        >
          <Icon name="plus" size={22} />
          Start a new enrollment
        </button>
      </footer>
    </>
  );
}
