import type { Metadata } from "next";
import { CareerForm } from "@/components/forms/career-form";
import { Container, PageIntro } from "@/components/ui/primitives";
import { interestAreas } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Careers",
  description:
    "Engineering areas OrionTrustLabs is interested in. These are not confirmed job openings. Expressions of interest are welcome.",
  path: "/careers",
});

const descriptions: Record<(typeof interestAreas)[number], string> = {
  "Senior Blockchain Engineer": "Protocol-level systems, chain data, and the operational behavior of live contracts.",
  "Smart Contract Engineer": "Solidity and neighboring execution environments, with attention to admin and upgrade paths.",
  "Blockchain Infrastructure Engineer": "Ingestion, indexing, and the machinery that keeps a cursor honest.",
  "Backend Engineer": "Services that store normalized records and expose them through stable read interfaces.",
  "Security Research Engineer": "Permission models, failure modes, and explainable signals. Not a bug-bounty desk.",
  "DevOps and Infrastructure Engineer": "How the pipeline itself is deployed, observed, and recovered.",
  "Technical Architect": "Boundaries between sources, interpretation, and the teams who will depend on the record.",
  "General engineering interest": "Experienced engineers whose work does not sit neatly in the list above.",
};

export default function CareersPage() {
  const roles = interestAreas.filter((role) => role !== "General engineering interest");

  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Areas of engineering interest."
        lede="OrionTrustLabs is early, and these are not open requisitions. They are the kinds of work the company expects to need. If your experience lines up, you can send an expression of interest. It is read by the company, not scored by an automated screen."
      />

      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-5">
            <h2 className="h-section">How the engineering work is approached</h2>
            <p>
              The culture worth describing is operational. We care about systems that can say when they are wrong: a gap
              in ingestion, a decode that failed, a rule that fired for a bad reason. People who enjoy that kind of
              honesty tend to fit. People looking for a published vacancy with a closing date will not find one on this
              page.
            </p>
            <p>
              Work can involve collaboration with external protocol and infrastructure teams. Clear writing is part of the
              job, because a signal nobody can explain is not finished.
            </p>
          </div>
          <ol className="border-t border-line lg:col-span-7">
            {roles.map((role, index) => (
              <li key={role} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[4rem_1fr]">
                <span className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-navy">{role}</h3>
                  <p className="mt-1 text-sm leading-6 text-body">{descriptions[role]}</p>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-signal uppercase">Area of interest</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">Expression of interest</h2>
            <p className="lede mt-4">
              Send a CV and a short note on the work you have actually done. PDF, DOC, and DOCX are accepted, up to 4 MB.
              Files are stored in a private bucket and are not publicly readable.
            </p>
          </div>
          <div className="lg:col-span-8">
            <CareerForm />
          </div>
        </Container>
      </section>
    </>
  );
}
