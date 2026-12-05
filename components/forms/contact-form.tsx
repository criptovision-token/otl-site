"use client";

import { useEffect, useRef, useState } from "react";
import { inquiryCategories } from "@/lib/site";
import { contactFromForm } from "@/lib/validation";
import { Consent, Field, FormBanner, Honeypot, SubmitButton, TextArea, TextInput } from "@/components/forms/fields";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm({ defaultCategory }: { defaultCategory?: string }) {
  const started = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    started.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = contactFromForm(new FormData(form));
    if (!parsed.success) {
      setStatus("error");
      setMessage("Check the highlighted fields.");
      setErrors(Object.fromEntries(Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""])));
      return;
    }

    setStatus("submitting");
    setErrors({});
    const data = new FormData(form);
    data.set("form_started_at", String(started.current));

    try {
      const response = await fetch("/api/contact", { method: "POST", body: data });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      } | null;
      if (response.ok && payload?.ok) {
        form.reset();
        setStatus("success");
        setMessage(payload.message || "Your inquiry has been received.");
        return;
      }
      setStatus("error");
      setMessage(payload?.message || "The inquiry could not be submitted.");
      setErrors(payload?.fieldErrors || {});
    } catch {
      setStatus("error");
      setMessage("The inquiry could not be submitted. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <FormBanner
        tone="success"
        message={message || "Your inquiry has been received. We read messages directly and reply when there is a relevant next step."}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <p className="text-sm text-muted">Required fields are marked with an asterisk.</p>
      {status === "error" && message ? <FormBanner tone="error" message={message} /> : null}
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="full_name" required error={errors.full_name}>
          {(props) => <TextInput {...props} autoComplete="name" />}
        </Field>
        <Field label="Work email" name="work_email" required error={errors.work_email}>
          {(props) => <TextInput {...props} type="email" autoComplete="email" />}
        </Field>
        <Field label="Company name" name="company_name" required error={errors.company_name}>
          {(props) => <TextInput {...props} autoComplete="organization" />}
        </Field>
        <Field label="Job title" name="job_title" error={errors.job_title}>
          {(props) => <TextInput {...props} autoComplete="organization-title" />}
        </Field>
      </div>
      <Field label="Company website" name="company_website" error={errors.company_website} hint="Optional. Include https://">
        {(props) => <TextInput {...props} type="url" autoComplete="url" />}
      </Field>
      <Field label="Inquiry category" name="inquiry_category" required error={errors.inquiry_category}>
        {(props) => (
          <select
            id={props.id}
            name={props.name}
            required={props.required}
            defaultValue={defaultCategory && inquiryCategories.includes(defaultCategory as (typeof inquiryCategories)[number]) ? defaultCategory : ""}
            aria-invalid={props.invalid || undefined}
            aria-describedby={props.describedBy}
            className="field-control"
          >
            <option value="" disabled>
              Select a category
            </option>
            {inquiryCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Message" name="message" required error={errors.message}>
        {(props) => <TextArea {...props} />}
      </Field>
      <Consent error={errors.privacy_consent} />
      <SubmitButton pending={status === "submitting"} label="Send inquiry" />
    </form>
  );
}
