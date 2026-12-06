"use client";

import { useRouter } from "next/navigation";
import { groupById, periodById, seasonById, shiftById } from "@/lib/data";
import { useStepGuard } from "@/lib/flow";
import { kwd, percent, quote } from "@/lib/pricing";
import { useEnrollment } from "@/components/EnrollmentProvider";
import { DiscountBadge, SiblingNudge } from "@/components/DiscountBadge";
import { Icon } from "@/components/Icon";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StepScreen } from "@/components/StepScreen";
import { TotalsBreakdown } from "@/components/TotalsBar";

export default function DiscountPage() {
  const ready = useStepGuard("/discount");
  const router = useRouter();
  const { state } = useEnrollment();
  if (!ready) return null;

  const season = seasonById(state.season)!;
  const period = periodById(state.period)!;
  const shift = shiftById(state.shift)!;
  const kids = state.children;
  const q = quote(season.price, kids.length);

  return (
    <StepScreen
      step={4}
      backTo="/children"
      footer={<PrimaryButton label={`Continue to pay ${kwd(q.total)} KWD`} onClick={() => router.push("/pay")} />}
    >
      <div>
        <h1 className="h1">
          Check and <b>save</b>
        </h1>
        <p className="lead" style={{ marginTop: 6 }}>
          {q.discount > 0 ? "Your family discount is already taken off." : "Here's everything before you pay."}
        </p>
      </div>

      {q.discount > 0 ? (
        <div className="stats">
          <div className="tile" style={{ background: "var(--reward-soft)" }}>
            <div className="tile-head" style={{ color: "var(--reward-ink)" }}>
              You save <Icon name="gift" size={20} />
            </div>
            <div className="big md" style={{ color: "var(--reward-ink)" }}>
              {kwd(q.discount)}
              <small style={{ color: "var(--reward-ink)" }}>KWD</small>
            </div>
            <div className="tile-foot">
              <span className="status" style={{ color: "var(--on-brand)", background: "var(--reward)" }}>
                -{percent(q.rate)} family
              </span>
            </div>
          </div>
          <div className="tile">
            <div className="tile-head">
              Swimmers <Icon name="kids" size={18} />
            </div>
            <div className="big md">
              {kids.length}
              <small>kids</small>
            </div>
            <div className="tile-foot">
              <span className="status s-idea">{period.perWeek} a week</span>
            </div>
          </div>
        </div>
      ) : (
        <SiblingNudge />
      )}

      <div className="card">
        <div className="sum-row">
          <span className="thumb">
            <Icon name={season.icon} size={22} />
          </span>
          <div>
            <b>{season.name}</b>
            <span>{season.dates}</span>
          </div>
        </div>
        <div className="sum-row">
          <span className="thumb">
            <Icon name="calendar" size={22} />
          </span>
          <div>
            <b>
              {period.label} · {period.days}
            </b>
            <span>
              {shift.label}, {shift.time}
            </span>
          </div>
        </div>
        <div className="hr" />
        {kids.map((c) => {
          const g = groupById(c.group)!;
          return (
            <div key={c.id} className="line">
              <div className="who">
                <b>{c.name}</b>
                <span>
                  {g.name} · ages {g.ages}
                </span>
              </div>
              <span>{kwd(season.price)} KWD</span>
            </div>
          );
        })}
        <div className="hr" />
        <TotalsBreakdown price={season.price} children={kids.length} />
      </div>

      {q.discount > 0 && <DiscountBadge children={kids.length} />}

      <button type="button" className="link-btn" style={{ alignSelf: "center" }} onClick={() => router.push("/children")}>
        Change children
      </button>
    </StepScreen>
  );
}
