import type { Metadata } from "next";
import { PartnershipForm } from "@/components/forms/partnership-form";
import { Container, PageIntro } from "@/components/ui/primitives";
import { collaborationAreas } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Technology Partnerships",
  description:
    "OrionTrustLabs collaborates with protocol teams, infrastructure providers, and security engineers on blockchain monitoring and protocol intelligence.",
  path: "/company/partnerships",
});

const audiences = [
  ["Blockchain development companies", "Teams shipping and maintaining production contracts for clients or for their own protocols."],
  ["Smart contract engineering teams", "Groups that own a codebase and already know which admin paths are sharp."],
  ["Protocol development teams", "People responsible for parameters, governance, and the dependencies a market assumes."],
  ["Independent technical experts", "Engineers and researchers who work across codebases and can help specify a surface honestly."],
  ["Infrastructure providers", "Operators of nodes, data access, and indexing who need protocol context beside their own telemetry."],
  ["Research and security engineering teams", "Groups whose reviews depend on knowing what changed, not only on reading a diff."],
];

export default function PartnershipsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Company · Partnerships"
        title="Looking for engineering collaborations that can last."
        lede="OrionTrustLabs is a technology company. The partnerships we want are with people who build, operate, or secure blockchain systems and who are willing to work on the monitoring problem in detail. This is not a logo program, a reseller list, or a request for endorsements."
      />

      <Container className="py-16">
        <h2 className="h-section">Who the conversation is for</h2>
        <ol className="mt-8 border-t border-line">
          {audiences.map(([title, text], index) => (
            <li key={title} className="grid gap-3 border-b border-line py-5 md:grid-cols-12">
              <span className="font-mono text-[12px] text-muted md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-navy md:col-span-4">{title}</h3>
              <p className="text-[15px] leading-6 text-body md:col-span-7">{text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="h-section">Areas of work</h2>
              <p className="lede mt-4">
                A collaboration can sit in one of these, or across two. We would rather scope a narrow technical effort
                than announce a broad alliance.
              </p>
            </div>
            <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
              {collaborationAreas.map((area) => (
                <div key={area} className="border-t border-line py-4">
                  <dt className="text-navy">{area}</dt>
                  <dd className="mt-1 text-sm leading-6 text-body">{areaDetail(area)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h-section">Partnership inquiry</h2>
          <p className="lede mt-4">
            Tell us who you are and what you want to work on. We read these directly. There is no service level attached
            to a reply, and sending a note does not create a contract. If the work is a fit, we will answer from the
            company.
          </p>
          <p className="mt-4 text-sm leading-6 text-muted">
            Please do not include secrets, exploit details, or personal data about other people. Vulnerability reports
            related to someone else’s system should go to that system’s maintainers.
          </p>
        </div>
        <div className="border border-line bg-paper p-5 sm:p-7 lg:col-span-7">
          <PartnershipForm />
        </div>
      </Container>
    </>
  );
}

function areaDetail(area: (typeof collaborationAreas)[number]) {
  switch (area) {
    case "Smart contract engineering":
      return "Specifying admin, upgrade, and module surfaces so a monitor matches the code that ships.";
    case "Blockchain infrastructure development":
      return "Ingestion, decoding, and the boundary with existing node or indexing infrastructure.";
    case "Protocol integration":
      return "Connecting a named protocol’s contracts and dependencies to the observation model.";
    case "Security intelligence":
      return "Defining which changes deserve review, and how the reason is stored with the signal.";
    case "Research and development":
      return "Joint work on representation, finality, and explainable rules. Notes, not press releases.";
    case "Joint technical initiatives":
      return "A bounded project with a shared technical outcome, agreed in writing before it starts.";
    default:
      return "";
  }
}
