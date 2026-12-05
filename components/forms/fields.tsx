"use client";

import { useId } from "react";

const control =
  "field-control";

export function Field({
  label,
  name,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: (props: { id: string; name: string; required?: boolean; describedBy?: string; invalid: boolean }) => React.ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-ink">
        {label}
        {required ? <span className="text-signal"> *</span> : null}
      </label>
      {children({ id, name, required, describedBy, invalid: Boolean(error) })}
      {hint && !error ? (
        <p id={hintId} className="mt-1.5 text-[13px] leading-5 text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 text-[13px] leading-5 text-signal" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({
  id,
  name,
  type = "text",
  required,
  describedBy,
  invalid,
  autoComplete,
}: {
  id: string;
  name: string;
  type?: string;
  required?: boolean;
  describedBy?: string;
  invalid: boolean;
  autoComplete?: string;
}) {
  return (
    <input
      id={id}
      name={name}
      type={type}
      required={required}
      autoComplete={autoComplete}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={control}
    />
  );
}

export function TextArea({
  id,
  name,
  required,
  describedBy,
  invalid,
}: {
  id: string;
  name: string;
  required?: boolean;
  describedBy?: string;
  invalid: boolean;
}) {
  return (
    <textarea
      id={id}
      name={name}
      required={required}
      rows={6}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={`${control} min-h-36 resize-y`}
    />
  );
}

export function SelectInput({
  id,
  name,
  required,
  describedBy,
  invalid,
  options,
  placeholder,
}: {
  id: string;
  name: string;
  required?: boolean;
  describedBy?: string;
  invalid: boolean;
  options: readonly string[];
  placeholder: string;
}) {
  return (
    <select
      id={id}
      name={name}
      required={required}
      defaultValue=""
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={control}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export function Consent({ error }: { error?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 text-sm leading-6 text-body">
        <input id={id} name="privacy_consent" type="checkbox" value="yes" required className="mt-1 h-4 w-4 accent-accent" />
        <span>
          I agree to OrionTrustLabs processing this information for the purpose described in the{" "}
          <a href="/privacy" className="text-accent-deep underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {error ? (
        <p className="mt-1.5 text-[13px] text-signal" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Fax
        <input name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormBanner({ message, tone }: { message: string; tone: "error" | "success" }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`border px-4 py-3 text-sm leading-6 ${
        tone === "error" ? "border-[#e2d2bf] bg-[#f7f1e8] text-ink" : "border-line bg-sand text-ink"
      }`}
    >
      {message}
    </p>
  );
}

export function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="otl-btn otl-btn-light otl-btn-primary inline-flex items-center justify-center px-4 py-2.5 text-[13px] tracking-[0.04em]"
    >
      {pending ? "Sending…" : label}
    </button>
  );
}
