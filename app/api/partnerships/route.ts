import { guardForm, jsonFail, jsonOk, serviceUnavailable } from "@/lib/http";
import { getServiceClient } from "@/lib/supabase/admin";
import { cleanNullable, cleanText, fieldErrorsFrom, partnershipFromForm } from "@/lib/validation";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonFail("The submission could not be read.", 400);
  }

  const blocked = guardForm(request, "partnerships", form);
  if (blocked) return blocked;

  const parsed = partnershipFromForm(form);
  if (!parsed.success) {
    return jsonFail("Check the highlighted fields.", 400, fieldErrorsFrom(parsed.error));
  }

  const supabase = getServiceClient();
  if (!supabase) return serviceUnavailable();

  const input = parsed.data;
  const { error } = await supabase.from("partnership_inquiries").insert({
    full_name: cleanText(input.full_name),
    work_email: cleanText(input.work_email).toLowerCase(),
    organization: cleanText(input.organization),
    role_title: cleanNullable(input.role_title),
    organization_website: cleanNullable(input.organization_website),
    collaboration_area: input.collaboration_area,
    relevant_experience: cleanNullable(input.relevant_experience),
    message: cleanText(input.message),
  });

  if (error) {
    console.error("partnership_inquiries insert failed", error.message);
    return jsonFail("Your inquiry could not be delivered. Please try again later.", 500);
  }

  return jsonOk("Your partnership inquiry has been received. If the work is a fit, we will reply directly.");
}
