"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GROUPS, PERIODS, SHIFTS, groupById, seasonById, shiftById, spotsLeft, type GroupId, type ShiftId } from "@/lib/data";
import { useStepGuard } from "@/lib/flow";
import { useEnrollment } from "@/components/EnrollmentProvider";
import { useToast } from "@/components/ConfirmationToast";
import { Chip } from "@/components/Chip";
import { Drawer } from "@/components/Drawer";
import { GroupCard } from "@/components/GroupCard";
import { Icon, Mascot } from "@/components/Icon";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SpotsPill } from "@/components/StatusPill";
import { StepScreen } from "@/components/StepScreen";

export default function PlanPage() {
  const ready = useStepGuard("/plan");
  const router = useRouter();
  const toast = useToast();
  const { state, update, setChildren } = useEnrollment();
  const [fullGroup, setFullGroup] = useState<GroupId | null>(null);
  const [waitlisted, setWaitlisted] = useState(false);
  const closeDrawer = useCallback(() => {
    setFullGroup(null);
    setWaitlisted(false);
  }, []);

  if (!ready) return null;
  const season = seasonById(state.season)!;
  const { period, shift, group } = state;
  const spots = (s: ShiftId, g: GroupId) => (period ? spotsLeft(season.id, period, s, g) : undefined);

  const pickGroup = (g: GroupId) => {
    if (shift && spots(shift, g) === 0) {
      setFullGroup(g);
      return;
    }
    update({ group: g });
    // A lone child follows the group picked here; siblings keep the groups set on their own cards.
    if (state.children.length === 1) setChildren((list) => list.map((c) => ({ ...c, group: g })));
  };

  const pickShift = (s: ShiftId) => {
    // Picking a time where the chosen group is full drops the group so it can't slip through.
    update({ shift: s, group: group && spots(s, group) === 0 ? undefined : group });
  };

  const missing = !period ? "Pick days to continue" : !shift ? "Pick a time to continue" : !group ? "Pick a group to continue" : null;
  const full = fullGroup ? groupById(fullGroup)! : null;

  return (
    <StepScreen
      step={2}
      backTo="/"
      footer={<PrimaryButton label={missing ?? "Continue"} blocked={!!missing} onClick={() => !missing && router.push("/children")} />}
    >
      <div className="season-strip">
        <div>
          <b>{season.name}</b>
          <span>
            {season.dates} · {season.price.toFixed(3)} KWD / child
          </span>
        </div>
        <Link className="link-btn" href="/" style={{ display: "grid", placeItems: "center" }}>
          Change
        </Link>
      </div>

      <section className="section" aria-labelledby="days-title">
        <h2 className="sec-title" id="days-title">
          Which days?
        </h2>
        <div className="pills">
          {PERIODS.map((p) => (
            <Chip
              key={p.id}
              title={p.label}
              detail={p.days}
              icon="calendar"
              selected={period === p.id}
              onSelect={() => update({ period: p.id, group: undefined })}
            />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="time-title">
        <div className="sec-row">
          <h2 className="sec-title" id="time-title">
            What time?
          </h2>
          <small>45 min lessons</small>
        </div>
        <div className="chip-stack">
          {SHIFTS.map((s) => (
            <Chip
              key={s.id}
              title={s.label}
              detail={s.time}
              icon={s.icon}
              tint={{ bg: s.tint, ink: s.ink }}
              selected={shift === s.id}
              onSelect={() => pickShift(s.id)}
            />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="group-title">
        <div className="sec-row">
          <h2 className="sec-title" id="group-title">
            Which group?
          </h2>
          <small>{shift && period ? "Spots left" : "By age"}</small>
        </div>
        <div className="cats">
          {GROUPS.map((g) => (
            <GroupCard key={g.id} group={g} spots={shift ? spots(shift, g.id) : undefined} selected={group === g.id} onSelect={() => pickGroup(g.id)} />
          ))}
        </div>
      </section>

      <Drawer open={!!full} onClose={closeDrawer} labelledBy="full-title">
        {full && shift && (
          <>
            <div className="d-head">
              <span className="pic" style={{ background: `var(--${full.id}-soft)`, color: `var(--${full.id})` }}>
                <Mascot group={full.id} size={36} />
              </span>
              <h2 id="full-title">
                <b>{full.name}</b> is full
                <br />
                in the {shiftById(shift)!.label.toLowerCase()}
              </h2>
            </div>
            <p className="lead">Pick another time on the same days. Spots update live.</p>
            <div className="opt-list">
              {SHIFTS.filter((s) => s.id !== shift).map((s) => {
                const left = spots(s.id, full.id) ?? 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="row"
                    disabled={left === 0}
                    onClick={() => {
                      update({ shift: s.id, group: full.id });
                      closeDrawer();
                      toast({ tone: "ok", message: `${full.name} · ${s.label} booked in` });
                    }}
                  >
                    <span className="thumb" style={{ width: 48, height: 48, borderRadius: 14, background: s.tint, color: s.ink }}>
                      <Icon name={s.icon} size={26} />
                    </span>
                    <span className="row-body">
                      <span className="row-title" style={{ fontSize: 16 }}>
                        {s.label} · {s.time.split(" – ")[0]} {s.time.slice(-2)}
                      </span>
                      <span className="row-meta">Same days, same coach team</span>
                    </span>
                    <SpotsPill spots={left} />
                  </button>
                );
              })}
            </div>
            {waitlisted ? (
              <div className="n-ok" role="status">
                You&apos;re on the {shiftById(shift)!.label.toLowerCase()} waitlist. We&apos;ll text you when a spot opens.
              </div>
            ) : (
              <button type="button" className="btn-ghost" style={{ color: "var(--reward-ink)", borderColor: "var(--reward-edge)" }} onClick={() => setWaitlisted(true)}>
                Join the {shiftById(shift)!.label.toLowerCase()} waitlist
              </button>
            )}
            <button type="button" className="link-btn" style={{ alignSelf: "center" }} onClick={closeDrawer}>
              Not now
            </button>
          </>
        )}
      </Drawer>
    </StepScreen>
  );
}
