import type { Metadata } from "next";
import { AssetLifecycle } from "@/components/diagrams/figures";
import { ClosingBand, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Tokenization and Real-World Assets",
  description:
    "Monitoring points along the lifecycle of tokenized and permissioned assets: issuance, eligibility, administration, and redemption. Not a compliance opinion.",
  path: "/solutions/tokenization",
});

export default function TokenizationPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · Tokenization"
        title="Permissioned assets have an administration layer. It should be visible."
        lede="Tokenization platforms coordinate issuance, eligibility, transfer limits, corporate actions, and redemption. Much of the operational risk sits in that administration, not in the transfer that finally moves a balance."
      />

      <Container className="py-16">
        <AssetLifecycle />
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-7">
            <h2 className="h-section text-[1.6rem]">Why the lifecycle is the monitoring map</h2>
            <p>
              A permissioned token can refuse a transfer, pause itself, replace an implementation, or rewrite who is
              allowed to hold it. Those actions are often split across a token, a compliance or registry module, and one or
              more admin roles. Teams running the platform know this. Their monitoring, if it exists, is frequently a set
              of ad hoc scripts around the one event that was painful last quarter.
            </p>
            <p>
              The infrastructure direction is to treat each stage as a place where a specific class of change should be
              recorded: supply at issuance, list updates at eligibility, restriction events at transfer, role and upgrade
              events at administration, distribution events at a corporate action, and burn or redemption when the asset
              leaves circulation. Off-chain registries and legal terms stay off-chain. The monitor does not become a
              second registry.
            </p>
          </div>
          <aside className="border-l border-line pl-6 text-[15px] leading-7 text-ink lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">Limit</p>
            <p className="mt-3">
              Seeing an on-chain action is not a judgment that the action was lawful, that an investor was eligible, or
              that a disclosure was adequate. OrionTrustLabs does not provide legal, regulatory, or compliance advice.
              Monitoring is an engineering record for the people who operate the system.
            </p>
          </aside>
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-12 py-16 md:grid-cols-2">
          <article>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Issuer platform</p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">The operator of the token system</h2>
            <p className="mt-4 text-[16px] leading-7 text-body">
              For the team that ships the contracts, the daily question is whether administration matched the change
              window: who paused, who upgraded, which eligibility list moved, which distribution was executed. A record
              that lines those up against the lifecycle is the operational benefit. It shortens internal review. It does
              not certify the asset.
            </p>
          </article>
          <article className="md:border-l md:border-line md:pl-10">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Permissioned transfer</p>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">The team that integrates the token</h2>
            <p className="mt-4 text-[16px] leading-7 text-body">
              A venue or application that lists a permissioned asset inherits its pause switch and its allow-list. The
              useful signal is that the switch moved, delivered to the team that has to halt a market or explain a failed
              transfer. Correlation with the issuer’s own process is a human step.
            </p>
          </article>
        </Container>
      </section>

      <Container className="py-14">
        <h2 className="text-xl text-navy">Expected benefit, if the record exists</h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-7 text-body">
          Administration stops being a side channel that is reconstructed from a block explorer during an incident.
          Issuance, eligibility, and redemption changes sit in the same history as ordinary transfers. That is the
          property worth building. Availability of this as a service is still ahead of the current development stage.
        </p>
      </Container>

      <ClosingBand
        title="Map the admin surface before the transfer surface."
        text="If you operate a tokenized asset system, start with who can change eligibility, code, and supply. The transfer stream is the easier part, and it is not where most surprises begin."
      />
    </>
  );
}
