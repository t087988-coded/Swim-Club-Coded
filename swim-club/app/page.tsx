"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SEASONS } from "@/lib/data";
import { useEnrollment } from "@/components/EnrollmentProvider";
import { Icon } from "@/components/Icon";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SeasonCard } from "@/components/SeasonCard";

// Seasons "load" once per visit (stands in for a real fetch) so the skeleton state is real.
let seasonsLoaded = false;

export default function SeasonsPage() {
  const router = useRouter();
  const { state, update } = useEnrollment();
  const [loading, setLoading] = useState(!seasonsLoaded);

  useEffect(() => {
    if (seasonsLoaded) return;
    const t = window.setTimeout(() => {
      seasonsLoaded = true;
      setLoading(false);
    }, 900);
    return () => window.clearTimeout(t);
  }, []);

  const chosen = SEASONS.find((s) => s.id === state.season);

  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <div className="brand">
            <span className="brand-mark">
              <Icon name="logo" size={22} />
            </span>
            Swim Club
          </div>
          <span className="step-pill">Step 1 of 5</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-art bob" src="/hero-swimmer.svg" alt="" width={330} height={210} />
      </section>

      <div className="sheet">
        <h1>
          Let&apos;s get your kids <b>swimming</b>
        </h1>
        <p className="lead">Pick a season. Signing up takes about two minutes.</p>
      </div>

      <main>
        <section className="section" aria-labelledby="seasons-title">
          <div className="sec-row">
            <h2 className="sec-title" id="seasons-title">
              Seasons
            </h2>
            <small>Prices per child</small>
          </div>

          {loading ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 500, color: "var(--teal-deep)" }} role="status">
                <svg className="spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 1 0 9 9" />
                </svg>
                Loading this year&apos;s seasons…
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="row" style={{ cursor: "default" }} aria-hidden="true">
                  <div className="skel" style={{ width: 60, height: 60, borderRadius: 16 }} />
                  <div className="row-body" style={{ gap: 8 }}>
                    <div className="skel" style={{ width: "60%", height: 16 }} />
                    <div className="skel" style={{ width: "85%", height: 12 }} />
                  </div>
                </div>
              ))}
            </>
          ) : (
            SEASONS.map((s) => <SeasonCard key={s.id} season={s} selected={state.season === s.id} onSelect={() => update({ season: s.id })} />)
          )}
        </section>

        <section className="stats" aria-label="About the club">
          <div className="tile">
            <div className="tile-head">
              Per coach <Icon name="kids" size={18} />
            </div>
            <div className="big">
              6<small>kids</small>
            </div>
            <div className="tile-foot">
              <span className="status s-idea">Small group</span>
            </div>
          </div>
          <div className="tile">
            <div className="tile-head">
              Water <Icon name="temperature" size={18} />
            </div>
            <div className="big">
              30<small>°C</small>
            </div>
            <div className="tile-foot">
              <span className="status s-low">Warm</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <PrimaryButton
          label={chosen ? `Continue with ${chosen.name.replace(" Season", "")}` : "Pick a season to continue"}
          blocked={!chosen}
          onClick={() => chosen && router.push("/plan")}
        />
      </footer>
    </>
  );
}
