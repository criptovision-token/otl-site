import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Container, PageIntro } from "@/components/ui/primitives";
import { inquiryCategories, site } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact OrionTrustLabs in Switzerland about the platform, engineering collaboration, partnerships, or careers.",
  path: "/contact",
});

const categoryNotes: Record<(typeof inquiryCategories)[number], string> = {
  "General Inquiry": "A question that does not fit the other paths.",
  "Technology Partnership": "A proposed engineering collaboration. The partnerships page has more context.",
  "Platform Inquiry": "A question about the infrastructure being built, including what is not available yet.",
  "Engineering Collaboration": "A concrete contract surface or technical problem to work through.",
  "Business Development": "A commercial conversation. The platform is still in development.",
  Careers: "An expression of interest. The careers form is the better path if you are attaching a CV.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow={`Contact · ${site.location}`}
        title="Write with the system you operate."
        lede="OrionTrustLabs reads inquiries directly. Tell us who you are and what you want to talk about. There is no published office address and no claim of a response time."
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-lg text-navy">Inquiry categories</h2>
          <ul className="mt-4 border-t border-line">
            {inquiryCategories.map((category) => (
              <li key={category} className="border-b border-line py-3">
                <p className="text-sm text-navy">{category}</p>
                <p className="mt-1 text-sm leading-6 text-body">{categoryNotes[category]}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-sm leading-6 text-body">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Location</p>
            <p className="mt-2 text-navy">{site.location}</p>
            {site.email ? (
              <p className="mt-3">
                <a className="text-accent-deep" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            ) : (
              <p className="mt-3 text-muted">A public email address will be listed here once it is confirmed. Use the form until then.</p>
            )}
            {site.linkedin ? (
              <p className="mt-2">
                <a className="text-accent-deep" href={site.linkedin} rel="noreferrer">
                  LinkedIn
                </a>
              </p>
            ) : null}
          </div>
        </div>
        <div className="border border-line bg-paper p-5 sm:p-7 lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </>
  );
}
