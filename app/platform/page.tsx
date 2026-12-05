import type { Metadata } from "next";
import { MonitoringSurface } from "@/components/diagrams/figures";
import { ArchitecturePipeline } from "@/components/diagrams/schematics";
import { ClosingBand, CodeFigure, Container, PageIntro, Stage } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Platform",
  description:
    "The OrionTrustLabs platform is infrastructure under development for blockchain data, smart contract monitoring, protocol intelligence, and operational alerting.",
  path: "/platform",
});

const chapters = [
  { href: "#overview", label: "Overview" },
  { href: "#data", label: "Blockchain data" },
  { href: "#contracts", label: "Contract monitoring" },
  { href: "#intelligence", label: "Protocol intelligence" },
  { href: "#risk", label: "Risk analysis" },
  { href: "#alerts", label: "Alerting" },
  { href: "#apis", label: "Developer interfaces" },
  { href: "#architecture", label: "Architecture" },
];

export default function PlatformPage() {
  return (
    <>
      <PageIntro
        eyebrow="Platform"
        title="Infrastructure for on-chain visibility."
        lede="OrionTrustLabs is designing a platform that turns public chain data into an operational record: what changed in a protocol, which permissions moved, and which dependencies were involved. This page describes that direction. It does not describe a system you can log into."
      />

      <Container className="py-10">
        <div className="grid gap-6 border border-line bg-paper p-5 md:grid-cols-3">
          <div>
            <Stage>Architectural direction</Stage>
            <p className="mt-2 text-sm leading-6 text-body">The intended shape of a layer. Not an implementation claim.</p>
          </div>
          <div>
            <Stage>In development</Stage>
            <p className="mt-2 text-sm leading-6 text-body">Work that is being designed and built. Not offered as a service.</p>
          </div>
          <div>
            <Stage>Planned interface</Stage>
            <p className="mt-2 text-sm leading-6 text-body">A future read or alert surface. Not a published API.</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Available functionality: none of the interfaces on this page are a production service today.
        </p>
      </Container>

      <Container className="pb-8">
        <nav aria-label="On this page" className="flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-4">
          {chapters.map((chapter) => (
            <a key={chapter.href} href={chapter.href} className="font-mono text-[11px] tracking-[0.12em] text-accent-deep uppercase">
              {chapter.label}
            </a>
          ))}
        </nav>
      </Container>

      <section id="overview" className="section-anchor border-t border-line">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>Architectural direction</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Platform overview</h2>
          </div>
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-8">
            <p>
              The platform is a pipeline with a narrow job: observe specified on-chain systems and keep an accountable record
              of meaningful change. It is not a block explorer, a custody product, or a general analytics suite.
            </p>
            <p>
              A team would describe the contracts, roles, and dependencies it operates. The pipeline would ingest the
              relevant data, decode it, attach protocol context, and deliver a signal when something in that description
              moves. The hard part is not drawing the boxes. It is handling reorgs, proxy upgrades, incomplete ABIs, and the
              difference between a noisy log and a change someone has to review.
            </p>
            <p>
              OrionTrustLabs is in the process of building that pipeline. Sections below separate the architecture from the
              parts still being specified.
            </p>
          </div>
        </Container>
      </section>

      <section id="data" className="section-anchor border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>In development</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Blockchain data infrastructure</h2>
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-4 text-[16.5px] leading-7 text-body">
              <p>
                Ingestion has to survive the ordinary failure modes of chain data: a websocket that stalls, a gap between a
                live head and a backfill, a reorganization that rewrites recent history. The design keeps a checkpoint per
                source — chain, height, and the identity of the last accepted record — so a gap is visible.
              </p>
              <p>
                Records are addressed by chain, transaction, and log or trace index. That identity is what makes retries
                safe. The infrastructure is being built for EVM-compatible environments first, because that is where the
                initial contract and event model is well understood. A supported-network list will be published only when
                ingestion for those networks is actually running.
              </p>
            </div>
            <dl className="mt-8 grid gap-px bg-line sm:grid-cols-3">
              {[
                ["Checkpoint", "Chain, height, and cursor so lag can be measured."],
                ["Identity", "Transaction hash plus log or trace index."],
                ["Gap", "A missing range is a record, not a silent skip."],
              ].map(([title, text]) => (
                <div key={title} className="bg-paper p-4">
                  <dt className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-ink">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section id="contracts" className="section-anchor border-t border-line">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>In development</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Smart contract monitoring</h2>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-[16.5px] leading-7 text-body">
              Contract monitoring watches a declared set of addresses and the implementation behind them. The useful unit is
              not “any log from this address.” It is a change in behavior or authority: a new implementation, a module
              added to a diamond or router, a role grant, a pause, a parameter write. Raw logs remain available so an
              engineer can inspect the source of a signal.
            </p>
            <MonitoringSurface />
          </div>
        </Container>
      </section>

      <section id="intelligence" className="section-anchor border-t border-line bg-sand">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>Architectural direction</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Protocol intelligence engine</h2>
          </div>
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-8">
            <p>
              The intelligence layer is where a decoded event becomes a protocol fact. A <span className="font-mono text-[0.92em]">RoleGranted</span> on
              an isolated contract is a clue. The same event on the admin of a vault, during a governance delay, against a
              known signer set, is an operational fact.
            </p>
            <p>
              Getting there requires a model of the protocol that the team can correct: which addresses are canonical, which
              roles matter, which external contracts are dependencies, which parameters are allowed to move without a
              review. That model is maintained data, not something inferred once and forgotten. The engine is being
              designed so a wrong label can be fixed without rewriting history.
            </p>
          </div>
        </Container>
      </section>

      <section id="risk" className="section-anchor border-t border-line">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>Architectural direction</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Risk detection and analysis</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[16.5px] leading-7 text-body">
              “Risk” is used here in an operational sense: a change that can move assets, halt a market, or widen who is
              allowed to act. The analysis step classifies a normalized record against the protocol model and keeps the
              reason beside the classification. A score without a reason is not part of the design.
            </p>
            <div className="mt-8 border-t border-line">
              {[
                ["Authority", "Roles, owners, guardians, and upgrade rights."],
                ["Behavior", "Implementation, module, and parameter changes."],
                ["Composition", "New or broken dependencies on external systems."],
                ["Movement", "Asset flows that sit outside the paths a team expects."],
              ].map(([title, text], index) => (
                <div key={title} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[8rem_1fr]">
                  <p className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</p>
                  <p className="text-navy">
                    {title}
                    <span className="mt-1 block text-[15px] leading-6 font-normal text-body">{text}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="alerts" className="section-anchor border-t border-line bg-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>Planned interface</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Alerting and notification</h2>
          </div>
          <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-8">
            <p>
              Notification is a delivery problem. The record should say what changed, which contract, which block, and why
              it matched a rule the team agreed to. Routing — to a queue, a chat channel, or an existing incident process —
              comes after the record is stable.
            </p>
            <p>
              Delivery is planned, not available. There is no public webhook, no paging integration, and no promise about
              latency. When a channel exists, its failure mode will be explicit: a failed delivery is itself something the
              operator can see.
            </p>
          </div>
        </Container>
      </section>

      <section id="apis" className="section-anchor border-t border-line">
        <Container className="grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Stage>Planned interface</Stage>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-navy">Developer APIs and integration</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[16.5px] leading-7 text-body">
              Engineering teams should be able to read the same records the alerting path uses. The sketch below shows the
              shape of that read, not an endpoint that resolves today. Authentication, pagination, and chain scope are
              still design work.
            </p>
            <CodeFigure
              label="Read sketch"
              caption="Illustrative JSON. Field names may change. This route is not deployed."
              code={`GET /v1/contracts/{address}/changes

{
  "chain": "unspecified",
  "contract": "0x…",
  "changes": [
    {
      "kind": "role_granted",
      "role": "DEFAULT_ADMIN_ROLE",
      "account": "0x…",
      "block": "…",
      "reason": "access-control"
    }
  ]
}`}
            />
          </div>
        </Container>
      </section>

      <section id="architecture" className="section-anchor bg-navy text-sand">
        <Container className="py-16 md:py-24">
          <Stage>Architectural direction</Stage>
          <h2 className="mt-3 max-w-[16em] text-[1.85rem] leading-snug font-medium tracking-[-0.02em]">
            Infrastructure architecture
          </h2>
          <p className="mt-5 max-w-[64ch] leading-7 text-mist">
            The same six layers described on the homepage, with the status of each called out here so the diagram is not
            mistaken for a running deployment.
          </p>
          <div className="mt-10">
            <ArchitecturePipeline />
          </div>
        </Container>
      </section>

      <ClosingBand
        eyebrow="Platform inquiry"
        title="Talk through a protocol surface."
        text="If you operate contracts that already need this kind of record, the useful next step is a technical conversation about the surface, not a product demo of a console that does not exist yet."
        href="/contact"
        action="Get in Touch"
      />
    </>
  );
}
