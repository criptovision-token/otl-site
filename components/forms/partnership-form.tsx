"use client";

import { useEffect, useRef, useState } from "react";
import { collaborationAreas } from "@/lib/site";
import { partnershipFromForm } from "@/lib/validation";
import { Consent, Field, FormBanner, Honeypot, SelectInput, SubmitButton, TextArea, TextInput } from "@/components/forms/fields";

type Status = "idle" | "submitting" | "success" | "error";

export function PartnershipForm() {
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
    const parsed = partnershipFromForm(new FormData(form));
    if (!parsed.success) {
      setStatus("error");
      setMessage("Check the highlighted fields.");
      setErrors(
        Object.fromEntries(
          Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [key, value?.[0] ?? ""]),
        ),
      );
      return;
    }

    setStatus("submitting");
    setErrors({});
    const data = new FormData(form);
    data.set("form_started_at", String(started.current));

    try {
      const response = await fetch("/api/partnerships", { method: "POST", body: data });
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
    return <FormBanner tone="success" message={message} />;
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
        <Field label="Organization" name="organization" required error={errors.organization}>
          {(props) => <TextInput {...props} autoComplete="organization" />}
        </Field>
        <Field label="Role" name="role_title" error={errors.role_title}>
          {(props) => <TextInput {...props} autoComplete="organization-title" />}
        </Field>
      </div>
      <Field label="Organization website" name="organization_website" error={errors.organization_website} hint="Optional.">
        {(props) => <TextInput {...props} type="url" autoComplete="url" />}
      </Field>
      <Field label="Collaboration area" name="collaboration_area" required error={errors.collaboration_area}>
        {(props) => <SelectInput {...props} options={collaborationAreas} placeholder="Select an area" />}
      </Field>
      <Field
        label="Relevant experience"
        name="relevant_experience"
        error={errors.relevant_experience}
        hint="Optional. Protocols, infrastructure, or security work that is in scope."
      >
        {(props) => <TextArea {...props} />}
      </Field>
      <Field label="Message" name="message" required error={errors.message}>
        {(props) => <TextArea {...props} />}
      </Field>
      <Consent error={errors.privacy_consent} />
      <SubmitButton pending={status === "submitting"} label="Submit partnership inquiry" />
    </form>
  );
}
