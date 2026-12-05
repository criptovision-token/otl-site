import type { Metadata } from "next";
import Link from "next/link";
import { WorkingModel } from "@/components/diagrams/figures";
import { ClosingBand, CodeFigure, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Web3 Engineering Teams",
  description:
    "How protocol and smart contract engineering teams can collaborate with OrionTrustLabs on monitoring surfaces, signals, and interfaces.",
  path: "/solutions/web3-engineering",
});

export default function EngineeringTeamsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · Engineering teams"
        title="The people who ship the contracts already know which changes matter."
        lede="Generic watchers treat every address the same. Engineering teams do not. This page is about working with those teams to name a surface, agree the signals, and design an interface that fits the way they already operate."
      />

      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="h-section">A working model</h2>
          <p className="lede mt-4">
            Four steps, repeated as the contracts change. Not a rollout plan with dates, and not a staffed engagement you
            can buy off a page.
          </p>
        </div>
        <div className="lg:col-span-7">
          <WorkingModel />
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="py-16">
          <h2 className="h-section">The interface seam</h2>
          <p className="lede mt-4">
            Most teams do not want another console as the system of record. They want an object they can put in the tools
            they have. The sketch is a discussion prop. It is not deployed, and the field names are not frozen.
          </p>
          <CodeFigure
            label="Signal object"
            caption="Illustrative payload. Delivery channel — API or notification — is part of the conversation, not a default."
            code={`{
  "id": "chain:tx:log",
  "kind": "implementation_changed",
  "contract": "0x…",
  "previous": "0x…",
  "next": "0x…",
  "block": "…",
  "reversible": true,
  "rule": "proxy.implementation"
}`}
          />
        </Container>
      </section>

      <Container className="grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-xl text-navy">What collaboration is for</h2>
          <ul className="mt-4 space-y-3 text-[15.5px] leading-7 text-body">
            <li>Naming the contracts and roles that constitute the system.</li>
            <li>Deciding which events are noise for this protocol.</li>
            <li>Catching proxy, module, and permission paths that a generic decoder flattens.</li>
            <li>Reviewing false positives with the people who can say why a change was intended.</li>
          </ul>
        </div>
        <div className="border border-line p-6">
          <h2 className="text-xl text-navy">What it is not</h2>
          <p className="mt-4 text-[15.5px] leading-7 text-body">
            This is not a catalog of prebuilt detectors, a retainers-for-alerts offer, or a claim that we will staff your
            incident rotation. Audit firms and internal security engineers keep their roles. The collaboration is about
            the infrastructure that makes their review faster to start.
          </p>
          <p className="mt-4 text-sm text-muted">
            Longer-running engineering partnerships are described separately, under{" "}
            <Link href="/company/partnerships" className="text-accent-deep">
              Technology Partnerships
            </Link>
            .
          </p>
        </div>
      </Container>

      <ClosingBand
        title="Start from a repository, not a category."
        text="If your team maintains a protocol or a set of contracts in production, the concrete next step is to walk through the admin and dependency surface and decide which signals would have changed a recent review."
        href="/contact"
        action="Engineering collaboration"
      />
    </>
  );
}
