export const MAX_CV_BYTES = 4 * 1024 * 1024;

const MIME = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;

type CvKind = keyof typeof MIME;

function kindFromName(name: string): CvKind | null {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (lower.endsWith(".docx")) return "docx";
  if (lower.endsWith(".doc")) return "doc";
  return null;
}

function matchesMagic(kind: CvKind, bytes: Uint8Array) {
  if (kind === "pdf") {
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }
  if (kind === "docx") {
    return bytes[0] === 0x50 && bytes[1] === 0x4b;
  }
  return bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
}

export async function validateCv(file: File) {
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false as const, message: "Attach a CV." };
  }
  if (file.size > MAX_CV_BYTES) {
    return { ok: false as const, message: "The CV must be 4 MB or smaller." };
  }

  const kind = kindFromName(file.name);
  if (!kind) {
    return { ok: false as const, message: "Upload a PDF, DOC, or DOCX file." };
  }

  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (!matchesMagic(kind, bytes)) {
    return { ok: false as const, message: "The file contents do not match a PDF, DOC, or DOCX document." };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_+/g, "_").slice(0, 80);

  return {
    ok: true as const,
    mime: MIME[kind],
    filename: safeName || `cv.${kind}`,
  };
}
