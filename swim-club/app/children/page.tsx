"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { seasonById, spotsLeft, type GroupId } from "@/lib/data";
import { childrenValid, useStepGuard } from "@/lib/flow";
import { discountRate, percent } from "@/lib/pricing";
import { newChild, useEnrollment, type Child } from "@/components/EnrollmentProvider";
import { useToast } from "@/components/ConfirmationToast";
import { ChildCard } from "@/components/ChildCard";
import { ChildStepper } from "@/components/ChildStepper";
import { DiscountBadge, SiblingNudge } from "@/components/DiscountBadge";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StepScreen } from "@/components/StepScreen";
import { TotalsBar } from "@/components/TotalsBar";

export default function ChildrenPage() {
  const ready = useStepGuard("/children");
  const router = useRouter();
  const toast = useToast();
  const { state, setChildren } = useEnrollment();
  const [showErrors, setShowErrors] = useState(false);

  // Start with one card so the parent can type straight away.
  const needsFirst = ready && state.children.length === 0;
  useEffect(() => {
    if (needsFirst && state.group) setChildren(() => [newChild(state.group!)]);
  }, [needsFirst, state.group, setChildren]);

  if (!ready || state.children.length === 0) return null;
  const season = seasonById(state.season)!;
  const kids = state.children;
  const isFull = (g: GroupId) => spotsLeft(season.id, state.period!, state.shift!, g) === 0;

  const announceDiscount = (before: number, after: number, undo: () => void) => {
    const rate = discountRate(after);
    if (rate > discountRate(before)) toast({ tone: "reward", message: `Family discount unlocked: ${percent(rate)} off`, actionLabel: "Undo", onAction: undo });
  };

  const addChild = () => {
    const child = newChild(state.group!);
    setChildren((list) => [...list, child]);
    announceDiscount(kids.length, kids.length + 1, () => setChildren((list) => list.filter((c) => c.id !== child.id)));
  };

  const removeChild = (child: Child) => {
    const at = kids.findIndex((c) => c.id === child.id);
    setChildren((list) => list.filter((c) => c.id !== child.id));
    const who = child.name.trim() || `Child ${at + 1}`;
    toast({
      tone: "ok",
      message: `${who} removed`,
      actionLabel: "Undo",
      onAction: () => setChildren((list) => [...list.slice(0, at), child, ...list.slice(at)]),
    });
  };

  const setCount = (n: number) => {
    if (n > kids.length) addChild();
    else if (n < kids.length) removeChild(kids[kids.length - 1]);
  };

  const update = (id: string, patch: Partial<Child>) => setChildren((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const valid = childrenValid(state);
  const goOn = () => {
    if (!valid) {
      setShowErrors(true);
      document.querySelector<HTMLInputElement>("input[data-child-name][aria-invalid], input[data-child-name]:placeholder-shown")?.focus();
      return;
    }
    router.push("/discount");
  };
  const unnamed = kids.filter((c) => !c.name.trim()).length;

  return (
    <StepScreen
      step={3}
      backTo="/plan"
      footer={
        <>
          <TotalsBar price={season.price} children={kids.length} />
          <PrimaryButton
            label={valid ? "Continue" : unnamed === 1 && kids.length === 1 ? "Add a first name to continue" : "Add every first name to continue"}
            blocked={!valid}
            onClick={goOn}
          />
        </>
      }
    >
      <div>
        <h1 className="h1">
          Who&apos;s <b>swimming?</b>
        </h1>
        <p className="lead" style={{ marginTop: 6 }}>
          Just a first name is enough.
        </p>
      </div>

      <ChildStepper count={kids.length} onChange={setCount} />

      {kids.length === 1 ? <SiblingNudge /> : <DiscountBadge children={kids.length} />}

      {kids.map((c, i) => (
        <ChildCard
          key={c.id}
          child={c}
          index={i}
          canRemove={kids.length > 1}
          showError={showErrors}
          isFull={isFull}
          onChange={(patch) => update(c.id, patch)}
          onRemove={() => removeChild(c)}
        />
      ))}
    </StepScreen>
  );
}
