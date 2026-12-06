"use client";

import { forwardRef } from "react";
import { Icon } from "./Icon";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: React.ReactNode;
  hint?: string;
  error?: string | null;
  /** e.g. "+965" shown as a chip before the input. */
  prefix?: string;
}

/** Label above a large soft input, with a hint or an inline error below. */
export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field({ id, label, hint, error, prefix, ...input }, ref) {
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  const control = <input ref={ref} id={id} className="field" aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...input} />;
  return (
    <div>
      <label className="lbl" htmlFor={id}>
        {label}
      </label>
      {prefix ? (
        <div className="phone-row">
          <span className="prefix">{prefix}</span>
          {control}
        </div>
      ) : (
        control
      )}
      {error ? (
        <span className="f-err" id={`${id}-err`}>
          <Icon name="alert" size={16} />
          <span>{error}</span>
        </span>
      ) : (
        hint && (
          <span className="hint" id={`${id}-hint`}>
            {hint}
          </span>
        )
      )}
    </div>
  );
});
