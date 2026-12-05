import { guardForm, jsonFail, jsonOk, serviceUnavailable } from "@/lib/http";
import { getServiceClient } from "@/lib/supabase/admin";
import { cleanNullable, cleanText, contactFromForm, fieldErrorsFrom } from "@/lib/validation";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonFail("The submission could not be read.", 400);
  }

  const blocked = guardForm(request, "contact", form);
  if (blocked) return blocked;

  const parsed = contactFromForm(form);
  if (!parsed.success) {
    return jsonFail("Check the highlighted fields.", 400, fieldErrorsFrom(parsed.error));
  }

  const supabase = getServiceClient();
  if (!supabase) return serviceUnavailable();

  const input = parsed.data;
  const { error } = await supabase.from("contact_messages").insert({
    full_name: cleanText(input.full_name),
    work_email: cleanText(input.work_email).toLowerCase(),
    company_name: cleanText(input.company_name),
    job_title: cleanNullable(input.job_title),
    company_website: cleanNullable(input.company_website),
    inquiry_category: input.inquiry_category,
    message: cleanText(input.message),
  });

  if (error) {
    console.error("contact_messages insert failed", error.message);
    return jsonFail("Your inquiry could not be delivered. Please try again later.", 500);
  }

  return jsonOk("Your inquiry has been received. We read messages directly and reply when there is a relevant next step.");
}
