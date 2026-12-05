import { validateCv } from "@/lib/files";
import { guardForm, jsonFail, jsonOk, serviceUnavailable } from "@/lib/http";
import { CV_BUCKET, getServiceClient } from "@/lib/supabase/admin";
import { careerFromForm, cleanNullable, cleanText, fieldErrorsFrom } from "@/lib/validation";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonFail("The submission could not be read.", 400);
  }

  const blocked = guardForm(request, "careers", form);
  if (blocked) return blocked;

  const parsed = careerFromForm(form);
  const fieldErrors = parsed.success ? {} : fieldErrorsFrom(parsed.error);
  const file = form.get("cv");

  if (!(file instanceof File)) {
    fieldErrors.cv = "Attach a CV.";
    return jsonFail("Check the highlighted fields.", 400, fieldErrors);
  }

  const cv = await validateCv(file);
  if (!cv.ok) fieldErrors.cv = cv.message;
  if (!parsed.success || !cv.ok) {
    return jsonFail("Check the highlighted fields.", 400, fieldErrors);
  }

  const supabase = getServiceClient();
  if (!supabase) return serviceUnavailable();

  const objectPath = `${crypto.randomUUID()}/${cv.filename}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  const uploaded = await supabase.storage.from(CV_BUCKET).upload(objectPath, bytes, {
    contentType: cv.mime,
    upsert: false,
  });

  if (uploaded.error) {
    console.error("career document upload failed", uploaded.error.message);
    return jsonFail("The CV could not be stored. Please try again later.", 500);
  }

  const input = parsed.data;
  const inserted = await supabase.from("job_applications").insert({
    full_name: cleanText(input.full_name),
    email: cleanText(input.email).toLowerCase(),
    phone: cleanNullable(input.phone),
    country: cleanText(input.country),
    position_interest: input.position_interest,
    linkedin_url: cleanNullable(input.linkedin_url),
    github_url: cleanNullable(input.github_url),
    years_experience: input.years_experience,
    cv_storage_path: objectPath,
    cv_file_name: cv.filename,
    cv_mime_type: cv.mime,
    cv_size_bytes: file.size,
    additional_information: cleanNullable(input.additional_information),
  });

  if (inserted.error) {
    console.error("job_applications insert failed", inserted.error.message);
    await supabase.storage.from(CV_BUCKET).remove([objectPath]);
    return jsonFail("Your application could not be delivered. Please try again later.", 500);
  }

  return jsonOk(
    "Your expression of interest has been received. These are areas of interest rather than open requisitions, and we reply when there is a relevant conversation.",
  );
}
