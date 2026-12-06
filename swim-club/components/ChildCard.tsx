"use client";

import { useState } from "react";
import { GROUPS, type GroupId } from "@/lib/data";
import type { Child } from "./EnrollmentProvider";
import { Chip } from "./Chip";
import { Field } from "./Field";
import { Icon } from "./Icon";

/** One card per child: number disc, first name (the only required field), group chips and optional details. */
export function ChildCard({
  child,
  index,
  canRemove,
  showError,
  isFull,
  onChange,
  onRemove,
}: {
  child: Child;
  index: number;
  canRemove: boolean;
  showError: boolean;
  isFull: (g: GroupId) => boolean;
  onChange: (patch: Partial<Child>) => void;
  onRemove: () => void;
}) {
  const [touched, setTouched] = useState(false);
  const [more, setMore] = useState(Boolean(child.school || child.grade || child.notes));
  const n = index + 1;
  const missing = child.name.trim() === "";
  const error = missing && (touched || showError) ? "Add your child's first name" : null;

  return (
    <div className="card">
      <div className="child-head">
        <div className="child-title">
          <span className="num">{n}</span>
          <span>{child.name.trim() || `Child ${n}`}</span>
        </div>
        {canRemove && (
          <button type="button" className="round" aria-label={`Remove ${child.name.trim() || `child ${n}`}`} onClick={onRemove}>
            <Icon name="close" size={20} />
          </button>
        )}
      </div>

      <Field
        id={`name-${child.id}`}
        data-child-name
        label="First name"
        placeholder="e.g. Sara"
        autoComplete="off"
        autoCapitalize="words"
        enterKeyHint="next"
        value={child.name}
        error={error}
        onChange={(e) => onChange({ name: e.target.value })}
        onBlur={() => setTouched(true)}
      />

      <div>
        <span className="lbl" id={`grp-${child.id}`}>
          Group
        </span>
        <div className="grid3" role="group" aria-labelledby={`grp-${child.id}`}>
          {GROUPS.map((g) => {
            const full = isFull(g.id) && child.group !== g.id;
            return (
              <Chip
                key={g.id}
                variant="mini"
                title={g.name}
                detail={full ? "Full" : `Ages ${g.ages}`}
                selected={child.group === g.id}
                disabled={full}
                onSelect={() => onChange({ group: g.id })}
              />
            );
          })}
        </div>
      </div>

      <button type="button" className="more" aria-expanded={more} aria-controls={`more-${child.id}`} onClick={() => setMore((m) => !m)}>
        <Icon name="down" size={18} />
        <span>
          School, grade &amp; health notes <small>(optional)</small>
        </span>
      </button>
      <div id={`more-${child.id}`} className={`collapse${more ? " open" : ""}`} inert={!more}>
        <div>
          <div className="collapse-inner">
            <div className="grid2">
              <Field id={`school-${child.id}`} label="School" value={child.school} onChange={(e) => onChange({ school: e.target.value })} />
              <Field id={`grade-${child.id}`} label="Grade" inputMode="numeric" value={child.grade} onChange={(e) => onChange({ grade: e.target.value })} />
            </div>
            <Field
              id={`notes-${child.id}`}
              label="Anything the coach should know?"
              hint="Allergies, asthma, fear of water…"
              value={child.notes}
              onChange={(e) => onChange({ notes: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
