"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useEnrollment, type Enrollment } from "@/components/EnrollmentProvider";

export const STEPS = [
  { path: "/", label: "Seasons" },
  { path: "/plan", label: "Days, time & group" },
  { path: "/children", label: "Your children" },
  { path: "/discount", label: "Discount" },
  { path: "/pay", label: "Pay" },
] as const;

export type StepPath = (typeof STEPS)[number]["path"] | "/done";

export const childrenValid = (s: Enrollment) => s.children.length > 0 && s.children.every((c) => c.name.trim() !== "");

/** The furthest step a parent may open, given what they have chosen so far. */
export function firstIncomplete(s: Enrollment): StepPath {
  if (!s.season) return "/";
  if (!s.period || !s.shift || !s.group) return "/plan";
  if (!childrenValid(s)) return "/children";
  return "/pay";
}

const ORDER: StepPath[] = ["/", "/plan", "/children", "/discount", "/pay", "/done"];

/**
 * Sends a parent who opens a step too early (a bookmark, a refresh after a reset)
 * back to the first step they still need. Returns true once the page may render.
 */
export function useStepGuard(step: StepPath): boolean {
  const { state, hydrated } = useEnrollment();
  const router = useRouter();

  let ready = hydrated;
  let target: StepPath | null = null;
  if (hydrated) {
    if (step === "/done") {
      if (!state.confirmation) target = firstIncomplete(state);
    } else {
      const need = firstIncomplete(state);
      if (ORDER.indexOf(need) < ORDER.indexOf(step)) target = need;
    }
    ready = target === null;
  }

  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  return ready;
}
