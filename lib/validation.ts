import { z } from "zod";
import { collaborationAreas, inquiryCategories, interestAreas } from "@/lib/site";

const emptyToNull = (value: string) => (value.length ? value : null);

const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `Enter your ${label}.`).max(max, `${label} is too long.`);

const optionalText = (max: number) => z.string().trim().max(max).transform(emptyToNull);

const optionalUrl = z
  .string()
  .trim()
  .max(300, "URL is too long.")
  .transform(emptyToNull)
  .refine(
    (value) => value === null || /^https?:\/\/\S+$/i.test(value),
    "Enter a full URL starting with http:// or https://.",
  );

const optionalPhone = z
  .string()
  .trim()
  .max(40, "Phone number is too long.")
  .transform(emptyToNull)
  .refine(
    (value) => value === null || /^[+()\d\s.-]{6,40}$/.test(value),
    "Enter a phone number using digits and standard separators.",
  );

const consent = z.literal(true, "Consent is required before this form can be submitted.");

export const contactSchema = z.object({
  full_name: requiredText("name", 120),
  work_email: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .max(200)
    .email("Enter a valid email address."),
  company_name: requiredText("company name", 160),
  job_title: optionalText(120),
  company_website: optionalUrl,
  inquiry_category: z.enum(inquiryCategories, "Select an inquiry category."),
  message: z.string().trim().min(1, "Enter a message.").max(5000, "Message is too long."),
  privacy_consent: consent,
});

export const partnershipSchema = z.object({
  full_name: requiredText("name", 120),
  work_email: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .max(200)
    .email("Enter a valid email address."),
  organization: requiredText("organization", 160),
  role_title: optionalText(120),
  organization_website: optionalUrl,
  collaboration_area: z.enum(collaborationAreas, "Select a collaboration area."),
  relevant_experience: optionalText(4000),
  message: z.string().trim().min(1, "Describe the collaboration you have in mind.").max(5000),
  privacy_consent: consent,
});

export const careerSchema = z.object({
  full_name: requiredText("name", 120),
  email: z.string().trim().min(1, "Enter your email.").max(200).email("Enter a valid email address."),
  phone: optionalPhone,
  country: requiredText("country", 80),
  position_interest: z.enum(interestAreas, "Select a position of interest."),
  linkedin_url: optionalUrl,
  github_url: optionalUrl,
  years_experience: z
    .number({ error: "Enter years of relevant experience." })
    .int("Enter a whole number of years.")
    .min(0, "Experience cannot be negative.")
    .max(60, "Enter a value of 60 or less."),
  additional_information: optionalText(5000),
  privacy_consent: consent,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type PartnershipInput = z.infer<typeof partnershipSchema>;
export type CareerInput = z.infer<typeof careerSchema>;

export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const flattened = error.flatten().fieldErrors as Record<string, string[] | undefined>;
  const errors: Record<string, string> = {};
  for (const [key, messages] of Object.entries(flattened)) {
    const message = messages?.[0];
    if (message) errors[key] = message;
  }
  return errors;
}

export function cleanText(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim();
}

export function cleanNullable(value: string | null) {
  if (!value) return null;
  const next = cleanText(value);
  return next.length ? next : null;
}

function consentValue(form: FormData) {
  const value = form.get("privacy_consent");
  return value === "yes" || value === "on" || value === "true";
}

export function contactFromForm(form: FormData) {
  return contactSchema.safeParse({
    full_name: String(form.get("full_name") ?? ""),
    work_email: String(form.get("work_email") ?? ""),
    company_name: String(form.get("company_name") ?? ""),
    job_title: String(form.get("job_title") ?? ""),
    company_website: String(form.get("company_website") ?? ""),
    inquiry_category: String(form.get("inquiry_category") ?? ""),
    message: String(form.get("message") ?? ""),
    privacy_consent: consentValue(form),
  });
}

export function partnershipFromForm(form: FormData) {
  return partnershipSchema.safeParse({
    full_name: String(form.get("full_name") ?? ""),
    work_email: String(form.get("work_email") ?? ""),
    organization: String(form.get("organization") ?? ""),
    role_title: String(form.get("role_title") ?? ""),
    organization_website: String(form.get("organization_website") ?? ""),
    collaboration_area: String(form.get("collaboration_area") ?? ""),
    relevant_experience: String(form.get("relevant_experience") ?? ""),
    message: String(form.get("message") ?? ""),
    privacy_consent: consentValue(form),
  });
}

export function careerFromForm(form: FormData) {
  const rawYears = String(form.get("years_experience") ?? "").trim();
  return careerSchema.safeParse({
    full_name: String(form.get("full_name") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    country: String(form.get("country") ?? ""),
    position_interest: String(form.get("position_interest") ?? ""),
    linkedin_url: String(form.get("linkedin_url") ?? ""),
    github_url: String(form.get("github_url") ?? ""),
    years_experience: rawYears === "" ? Number.NaN : Number(rawYears),
    additional_information: String(form.get("additional_information") ?? ""),
    privacy_consent: consentValue(form),
  });
}
