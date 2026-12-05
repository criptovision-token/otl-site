import type { Metadata } from "next";
import { Container, LegalNotice } from "@/components/ui/primitives";
import { site } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use",
  description: "Terms for using the OrionTrustLabs website. The platform described on the site is under development.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="h-page mt-4">Terms of Use</h1>
      <p className="mt-4 font-mono text-[12px] text-muted">Working draft · December 2026</p>
      <div className="mt-6 max-w-[72ch]">
        <LegalNotice />
        <div className="prose-article mt-8">
          <p>
            These terms govern use of the {site.name} website. They are a draft for counsel. They are not a contract for
            software, a service-level agreement, or an offer of employment.
          </p>

          <h2>The site describes work in progress</h2>
          <p>
            Pages about the platform, technology, and solutions describe infrastructure {site.name} is designing and
            building. They are not a statement that a production system, API, network integration, or monitoring service is
            available. Diagrams and interface sketches are illustrative. Do not rely on them as a specification of a system
            you can call.
          </p>

          <h2>No professional advice</h2>
          <p>
            Nothing on this site is legal, regulatory, investment, or security-audit advice. Notes in Insights are
            engineering commentary. Monitoring, as described here, does not determine that a transaction was compliant or
            that a loss was prevented.
          </p>

          <h2>Using the forms</h2>
          <p>
            You may send a contact message, a partnership inquiry, or an expression of interest if the information is
            accurate and you have the right to share it, including any CV. Do not submit secrets, credentials, exploits, or
            personal information about other people. We may decline or ignore a submission. Sending a form does not create
            a partnership, a customer relationship, or an obligation to reply.
          </p>

          <h2>Acceptable use</h2>
          <p>
            Do not interfere with the site, probe it for vulnerabilities without permission, submit automated spam, or
            attempt to access stored inquiries or CV files. Those files are not public.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The text, diagrams, and visual design of this site are owned by {site.name} or its licensors, except where a
            page says otherwise. You may link to public pages. You may not copy the site into another product or present
            the materials as your own. Trademarks of other companies, if mentioned for context, remain theirs.
          </p>

          <h2>Liability</h2>
          <p>
            The site is provided as available information. To the extent Swiss law allows a limitation, {site.name} is not
            liable for decisions made solely from reading the site, or for loss arising from downtime or from an error in
            published text. Nothing in these terms limits liability that cannot legally be limited, including for unlawful
            intent or gross negligence where mandatory law so provides. Counsel should settle this clause before
            publication.
          </p>

          <h2>Law</h2>
          <p>
            The working assumption is that Swiss law governs these terms, excluding conflict-of-law rules that would point
            elsewhere, and that the courts of Switzerland have jurisdiction, without taking away mandatory consumer or
            data-protection forums that the law does not allow to be waived. The specific venue should be confirmed with
            the company’s registered seat.
          </p>

          <h2>Changes</h2>
          <p>Updated terms will be posted on this page. Continued use of the site after an update is not, by itself, a signature. Material contracts will be made in a separate document.</p>
        </div>
      </div>
    </Container>
  );
}
