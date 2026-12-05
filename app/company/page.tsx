import type { Metadata } from "next";
import Link from "next/link";
import { ClosingBand, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Company",
  description:
    "OrionTrustLabs is developing blockchain intelligence infrastructure for visibility, security, and operational resilience.",
  path: "/company",
});

const principles = [
  ["Security by design", "Observation infrastructure is built so that it cannot become a signing path. The systems it watches move value. The monitor should not."],
  ["Reliable and observable systems", "If the pipeline is late or blind, that fact has to be as visible as a protocol event. A silent gap is a defect."],
  ["Modular architecture", "Sources, decoders, protocol models, and delivery are separate. A new contract surface should not require a new platform."],
  ["Transparent process", "Schemas, rule identifiers, and ABI versions are things an integrating engineer can inspect. Interpretation is not a black box."],
  ["Production orientation", "The target is contracts that are already live: upgrades, partial information, reorgs, and operational deadlines."],
  ["Long-term collaboration", "Protocol knowledge sits with the teams who ship it. The infrastructure gets better when that knowledge is maintained, not extracted once."],
];

export default function CompanyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Company"
        title="A startup focused on the operational record of on-chain systems."
        lede="OrionTrustLabs is a technology company developing infrastructure for blockchain security and protocol intelligence. The company is early. This site describes the work, not a history of customers, rounds, or offices."
      />

      <Container className="py-16">
        <div className="max-w-[70ch] space-y-4 text-[17px] leading-8 text-body">
          <p>
            Blockchain organizations run systems whose important state is public and still hard to operate. Contracts are
            upgraded, permissions move, governance executes, and dependencies fail in public, while the team that owns the
            system hears about it late or in the wrong form.
          </p>
          <p>
            We are building infrastructure so that those changes can be ingested, interpreted, and handed to the engineers
            who already carry the operational responsibility. The company is organized around that engineering problem.
          </p>
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-0 md:grid-cols-2">
          <article className="border-b border-line py-12 md:border-r md:border-b-0 md:py-16 md:pr-12">
            <p className="eyebrow">Mission</p>
            <p className="mt-5 text-[1.55rem] leading-snug font-medium tracking-[-0.02em] text-navy">
              To develop reliable blockchain intelligence infrastructure that improves the visibility, security, and
              operational resilience of decentralized systems.
            </p>
          </article>
          <article className="py-12 md:py-16 md:pl-12">
            <p className="eyebrow">Vision</p>
            <p className="mt-5 text-[1.55rem] leading-snug font-medium tracking-[-0.02em] text-navy">
              To contribute to a blockchain ecosystem where organizations can operate complex on-chain infrastructure with
              greater transparency, confidence, and technical control.
            </p>
          </article>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <p className="eyebrow">Engineering philosophy</p>
        <h2 className="h-section mt-4 max-w-[16em]">Constraints we would rather keep than sloganize.</h2>
        <ol className="mt-8 border-t border-line">
          {principles.map(([title, text], index) => (
            <li key={title} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[4rem_1fr]">
              <span className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg text-navy">{title}</h3>
                <p className="mt-2 max-w-[68ch] text-[15.5px] leading-7 text-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <section className="border-t border-line bg-sand">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Research and development</p>
            <h2 className="h-section mt-4">Study the monitoring problem before naming a product around it.</h2>
          </div>
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-8">
            <p>
              Current research and development is engineering work: how to represent protocol context, how to treat
              reorganizations honestly, how permission and upgrade paths should be modeled, and how an alert stays
              explainable. Notes from that work are published in{" "}
              <Link href="/insights" className="text-accent-deep">
                Insights
              </Link>{" "}
              when they are worth a reader’s time. They are not presented as experimental findings or as company
              announcements.
            </p>
            <p>
              We do not publish a headcount, a funding history, or a roster of people. Those facts will be stated when
              they are confirmed and relevant. Until then, the public record of the company is the technical position on
              this site.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid items-end gap-8 py-16 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">Technology collaboration</p>
            <h2 className="h-section mt-4">The work gets specific only with other engineers.</h2>
            <p className="lede mt-4">
              Protocol teams, infrastructure providers, security engineers, and independent specialists are the
              collaboration we are set up to have. The scope is technical and meant to last longer than a single
              integration workshop.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link href="/company/partnerships" className="text-sm text-accent-deep underline underline-offset-4">
              Technology partnerships
            </Link>
          </div>
        </Container>
      </section>

      <ClosingBand
        title="If the problem is one you already have, write."
        text="Company inquiries, technical conversations, and partnership notes all come through the same careful path. Tell us what you operate."
      />
    </>
  );
}
