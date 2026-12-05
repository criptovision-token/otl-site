import type { Metadata } from "next";
import { AssetLanes } from "@/components/diagrams/figures";
import { ClosingBand, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Digital Asset Platforms",
  description:
    "Operational visibility for digital asset platforms: account movement, contract controls, and policy changes, without taking custody.",
  path: "/solutions/digital-asset-platforms",
});

export default function DigitalAssetsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · Digital asset platforms"
        title="Where did it move, and was that path expected?"
        lede="Platforms that hold, route, or account for digital assets already have ledgers. The missing piece is often the link between an on-chain movement and the control that allowed it."
      />

      <Container className="py-16">
        <div className="grid gap-10 border-y border-line py-10 md:grid-cols-2">
          <blockquote className="text-2xl leading-snug font-medium tracking-[-0.02em] text-navy">
            A transfer can be valid on-chain and still be outside the operating procedure.
          </blockquote>
          <blockquote className="text-2xl leading-snug font-medium tracking-[-0.02em] text-navy">
            A role change can matter more than the transfer it later permits.
          </blockquote>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-6">
            <p>
              Digital asset platforms span exchanges, brokers, treasury operations, and the software around them. Their
              on-chain footprint is a mix of accounts, allowances, policy contracts, and venues. Finance and operations
              teams see balances. Engineering sees transactions. Security sees neither as a single sequence.
            </p>
            <p>
              OrionTrustLabs is designing infrastructure that keeps those sequences inspectable: which account moved value,
              which contract mediated it, and which control — an allowance, a role, a policy module — was in force. The
              platform does not take custody, does not co-sign, and does not replace the books of record.
            </p>
          </div>
          <div className="lg:col-span-6">
            <AssetLanes />
          </div>
        </div>
      </Container>

      <section className="bg-navy text-sand">
        <Container className="py-16">
          <p className="eyebrow text-mist-dim">Operational sequence</p>
          <h2 className="mt-3 max-w-[16em] text-[1.8rem] font-medium tracking-[-0.02em]">How a review would actually run</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Notice", "A movement or a control change matches a path the team marked as worth a look."],
              ["Explain", "The record carries the accounts, the contract, and the control that authorized the path."],
              ["Hand off", "Someone already responsible decides. The infrastructure does not open a ticket by itself or freeze funds."],
            ].map(([title, text], index) => (
              <li key={title} className="border-t border-white/20 pt-4">
                <p className="font-mono text-[11px] text-mist-dim">0{index + 1}</p>
                <h3 className="mt-2 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h-section">Practical uses</h2>
          <div className="mt-6 space-y-6 text-[16px] leading-7 text-body">
            <p>
              <span className="text-navy">Treasury movement.</span> A known treasury address sends to a destination outside
              the set of venues and contracts on the allow-path. The signal is the destination and the amount’s asset, with
              the transaction reference. It is a prompt for the treasury process, not an accusation.
            </p>
            <p>
              <span className="text-navy">Allowance and role drift.</span> An approval remains open, or an operator role is
              granted on a policy contract. These are quiet changes. They matter because they widen what a later
              transaction can do.
            </p>
            <p>
              <span className="text-navy">Venue and contract mediation.</span> Value that passes through a router, bridge, or
              internal vault is easy to misread as two unrelated transfers. The intended record keeps the mediating
              contract on the same line as the accounts.
            </p>
          </div>
        </div>
        <aside className="border border-line bg-sand p-6 lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Outside the scope</p>
          <ul className="mt-4 space-y-3 text-[15px] leading-6 text-ink">
            <li>Custody, signing, and key ceremonies.</li>
            <li>A determination that a transaction was compliant.</li>
            <li>Replacement of internal accounting or reconciliation.</li>
            <li>A live console. The interface work is still ahead of any deployment.</li>
          </ul>
        </aside>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="py-14">
          <h2 className="text-xl text-navy">What changes for the operation</h2>
          <p className="mt-4 max-w-[68ch] text-[16px] leading-7 text-body">
            Reviews start from a record that already names the path, instead of from a hash someone pasted into a chat.
            That is the benefit worth designing for. It depends on the platform telling us which accounts and controls are
            in bounds. Without that, the pipeline is just another firehose.
          </p>
        </Container>
      </section>

      <ClosingBand
        title="Describe the paths you already trust."
        text="A useful starting point is the set of accounts, contracts, and controls your operating procedure already names. We can talk about what a record of departure from those paths would need to contain."
      />
    </>
  );
}
