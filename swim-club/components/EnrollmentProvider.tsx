"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { GroupId, PeriodId, SeasonId, ShiftId } from "@/lib/data";

export interface Child {
  id: string;
  name: string;
  group: GroupId;
  school: string;
  grade: string;
  notes: string;
}

export type PayMethod = "knet" | "card" | "apple";

export interface Confirmation {
  ref: string;
  total: number;
  phone: string;
  children: Child[];
}

export interface Enrollment {
  season?: SeasonId;
  period?: PeriodId;
  shift?: ShiftId;
  group?: GroupId;
  children: Child[];
  parentName: string;
  phone: string;
  method: PayMethod;
  confirmation?: Confirmation;
}

const EMPTY: Enrollment = { children: [], parentName: "", phone: "", method: "knet" };
const KEY = "swim-club-enrollment";

let seq = 0;
export function newChild(group: GroupId): Child {
  seq += 1;
  return { id: `c${Date.now().toString(36)}${seq}`, name: "", group, school: "", grade: "", notes: "" };
}

interface Ctx {
  state: Enrollment;
  /** False until saved progress has been read from this browser session. */
  hydrated: boolean;
  update: (patch: Partial<Enrollment>) => void;
  setChildren: (fn: (children: Child[]) => Child[]) => void;
  reset: () => void;
}

const EnrollmentContext = createContext<Ctx | null>(null);

export function EnrollmentProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Enrollment>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  // Keep progress across refreshes on the same tab (no database yet).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setState({ ...EMPTY, ...JSON.parse(saved) });
    } catch {
      /* ignore unreadable storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: the flow still works in memory */
    }
  }, [state, hydrated]);

  const update = useCallback((patch: Partial<Enrollment>) => setState((s) => ({ ...s, ...patch })), []);
  const setChildren = useCallback(
    (fn: (children: Child[]) => Child[]) => setState((s) => ({ ...s, children: fn(s.children) })),
    [],
  );
  const reset = useCallback(() => setState(EMPTY), []);

  const value = useMemo(() => ({ state, hydrated, update, setChildren, reset }), [state, hydrated, update, setChildren, reset]);
  return <EnrollmentContext.Provider value={value}>{children}</EnrollmentContext.Provider>;
}

export function useEnrollment(): Ctx {
  const ctx = useContext(EnrollmentContext);
  if (!ctx) throw new Error("useEnrollment must be used inside EnrollmentProvider");
  return ctx;
}
