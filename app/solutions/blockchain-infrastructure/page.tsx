import type { Metadata } from "next";
import Link from "next/link";
import { ServiceBoundary } from "@/components/diagrams/figures";
import { ClosingBand, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Blockchain Infrastructure",
  description:
    "An observation layer for blockchain infrastructure providers: nodes, data access, and the protocol dependencies their customers run on.",
  path: "/solutions/blockchain-infrastructure",
});

export default function InfrastructureSolutionPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · Infrastructure providers"
        title="Your stack is the product. The protocols on top of it still move."
        lede="Node operators, RPC providers, indexers, and other access-layer companies are asked about incidents in systems they do not control. An observation layer is a way to answer with records, without pretending to operate the customer’s protocol."
      />

      <Container className="grid gap-10 py-16 lg:grid-cols-12">
        <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-7">
          <h2 className="h-section text-[1.6rem]">A technical brief</h2>
          <p>
            Infrastructure providers already monitor their own machines: peers, disk, latency, error rates. That telemetry
            does not say that a customer’s admin key changed, that a widely used contract upgraded, or that a dependency
            shared by several customers paused. Those facts are on-chain, and they show up as support tickets phrased as
            infrastructure faults.
          </p>
          <p>
            The separation matters. Chain access stays in the provider’s stack, including signing and key management, which
            this project does not touch. What sits beside it is a read model of protocol change for the contracts that
            provider has a reason to care about — their own operational contracts, or the small set of upstream systems
            their customers concentrate on.
          </p>
          <p>
            OrionTrustLabs is not offering to replace an indexer or an RPC fleet. The work is the interpretation layer those
            systems usually stop short of.
          </p>
        </div>
        <div className="lg:col-span-5">
          <ServiceBoundary />
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="py-16">
          <h2 className="h-section">Where it shows up in the operation</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            <article>
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Internal review</h3>
              <p className="mt-3 text-[15.5px] leading-7 text-body">
                During an incident, the question “did the chain data lie, or did the contract change?” needs a timestamped
                record of the contract, not a reread of logs after the fact.
              </p>
            </article>
            <article>
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Customer context</h3>
              <p className="mt-3 text-[15.5px] leading-7 text-body">
                A status note can distinguish a provider-side fault from an upstream protocol event. That only works if the
                upstream event was already in a model, not discovered during the call.
              </p>
            </article>
            <article>
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Dependency awareness</h3>
              <p className="mt-3 text-[15.5px] leading-7 text-body">
                Providers depend on other contracts too: bridges used for operations, staking contracts, billing tokens.
                Those are in scope for the same pipeline, declared explicitly.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <h2 className="h-section">Operational benefits, stated narrowly</h2>
        <ul className="mt-6 max-w-[68ch] border-t border-line font-mono text-[13px] leading-7 text-ink">
          {[
            "A checkpointed view of declared contracts, separate from host metrics.",
            "Upgrade and permission changes kept as records with transaction references.",
            "A boundary that does not require handing over signing keys.",
            "Language a support engineer can quote without inventing a root cause.",
          ].map((item) => (
            <li key={item} className="border-b border-line py-3">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[68ch] text-sm leading-6 text-muted">
          None of these are measured outcomes. They are the properties the design is aiming at. Integration work with
          infrastructure teams is described on the{" "}
          <Link href="/company/partnerships" className="text-accent-deep">
            partnerships
          </Link>{" "}
          page.
        </p>
      </Container>

      <ClosingBand
        eyebrow="Infrastructure collaboration"
        title="Compare notes on the boundary."
        text="If you run chain access or indexing infrastructure, the relevant conversation is which protocol facts your customers already ask you to explain, and which of those facts you want as records rather than as folklore."
        href="/company/partnerships"
        action="Partnership inquiry"
      />
    </>
  );
}
