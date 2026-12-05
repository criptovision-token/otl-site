import type { Metadata } from "next";
import { CodeFigure, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Technology",
  description:
    "How OrionTrustLabs approaches blockchain data ingestion, event processing, multi-chain observation, permissions, and API integration. Architectural notes, not a support matrix.",
  path: "/technology",
});

const contents = [
  ["ingestion", "Ingestion and indexing"],
  ["events", "Event processing"],
  ["evm", "EVM-compatible infrastructure"],
  ["multichain", "Multi-chain architecture"],
  ["permissions", "State and permissions"],
  ["realtime", "Event-driven systems"],
  ["risk", "Risk intelligence pipelines"],
  ["api", "API-based integration"],
  ["observability", "Infrastructure observability"],
  ["integrity", "Security and data integrity"],
];

export default function TechnologyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Technology"
        title="Engineering notes for people who will have to operate this."
        lede="This page is written for CTOs, architects, and senior blockchain engineers. It describes how the infrastructure is being designed. Examples are illustrative. They are not benchmarks, and they are not a list of supported networks or completed integrations."
      />

      <Container className="grid gap-12 py-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Contents</p>
          <ol className="mt-4 space-y-2">
            {contents.map(([id, label], index) => (
              <li key={id}>
                <a href={`#${id}`} className="flex gap-3 text-sm text-body hover:text-navy">
                  <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[72ch] space-y-16">
          <section id="ingestion" className="section-anchor">
            <h2 className="h-section">Blockchain data ingestion and indexing</h2>
            <div className="mt-5 space-y-4 text-[16.5px] leading-7 text-body">
              <p>
                Ingestion is a cursor problem before it is an analytics problem. A source has a chain identity, a height,
                and a position inside the block. The indexer has to be able to resume from that cursor, backfill a gap, and
                say when the live head and the stored head disagree.
              </p>
              <p>
                We treat logs, traces, and explicit state reads as different inputs. Logs are the cheapest signal and the
                easiest to miss if a contract does not emit what operators need. State reads are more expensive and are
                reserved for values that are not represented by a trustworthy event, such as a storage slot behind an
                upgradeable proxy. Indexing both does not mean indexing everything. The scope is the contracts a team has
                declared.
              </p>
            </div>
          </section>

          <section id="events" className="section-anchor">
            <h2 className="h-section">Smart contract event processing</h2>
            <p className="mt-5 text-[16.5px] leading-7 text-body">
              An event is a topic list plus data, meaningful only with an ABI and a block context. Processing means: filter
              to the addresses in scope, decode with a versioned ABI, and emit a normalized record that still points at the
              raw log. If decoding fails, the failure is kept. Dropping an undecoded log hides exactly the upgrade that
              changed the ABI.
            </p>
            <CodeFigure
              label="Solidity · event shape"
              caption="A familiar access-control event. Shown as the kind of input the decoder has to accept, not as a monitored contract."
              code={`event RoleGranted(
    bytes32 indexed role,
    address indexed account,
    address indexed sender
);`}
            />
            <CodeFigure
              label="Normalized record"
              caption="Illustrative. The chain field stays unspecified until a network is actually supported."
              code={`{
  "kind": "role_granted",
  "chainId": null,
  "address": "0x…",
  "topics": ["0x…", "0x…role", "0x…account"],
  "decoded": {
    "role": "0x…",
    "account": "0x…",
    "sender": "0x…"
  },
  "blockNumber": "…",
  "logIndex": 4,
  "txHash": "0x…"
}`}
            />
          </section>

          <section id="evm" className="section-anchor">
            <h2 className="h-section">EVM-compatible infrastructure</h2>
            <div className="mt-5 space-y-4 text-[16.5px] leading-7 text-body">
              <p>
                The first execution model is the EVM: accounts, contract code, logs, and the common proxy patterns
                (transparent, UUPS, beacon, diamond-style modules). That choice is about the shape of the data, not a claim
                that every EVM network is connected.
              </p>
              <p>
                EVM compatibility is also a source of false comfort. Opcode equivalence does not imply the same finality,
                the same trace API, or the same behavior under reorg. Those differences sit in the source adapter, not in
                the normalized record. The record should not leak a vendor’s JSON-RPC dialect past the adapter.
              </p>
            </div>
          </section>

          <section id="multichain" className="section-anchor">
            <h2 className="h-section">Multi-chain architecture</h2>
            <p className="mt-5 text-[16.5px] leading-7 text-body">
              Multiple chains are multiple cursors. A transfer that begins on one network and is represented on another is
              two observations plus a correlation key the protocol defines — a message id, a nonce, a shared identifier —
              not a single magical transaction. The architecture keeps chain identity on every record and refuses to merge
              histories that do not share a key. Finality assumptions are per source. A fast chain does not get to mark a
              slow chain’s record as settled.
            </p>
          </section>

          <section id="permissions" className="section-anchor">
            <h2 className="h-section">Contract state and permission monitoring</h2>
            <div className="mt-5 space-y-4 text-[16.5px] leading-7 text-body">
              <p>
                Permissions are state. Some of that state is announced by events such as <span className="font-mono text-[0.92em]">RoleGranted</span>,{" "}
                <span className="font-mono text-[0.92em]">OwnershipTransferred</span>, or a timelock’s{" "}
                <span className="font-mono text-[0.92em]">CallScheduled</span>. Some of it is only visible by reading storage
                or by following an implementation pointer. A monitor that trusts events alone will miss a proxy upgrade
                that does not emit, and a monitor that re-reads all storage will drown.
              </p>
              <p>
                The design is selective. Declared roles, owners, implementation slots, and a small set of parameters are
                read on a cadence and also checked when a related event arrives. Disagreement between the event stream and
                the read is itself a signal: either the ABI is wrong, the event was missed, or the state changed through a
                path that was not modeled.
              </p>
            </div>
          </section>

          <section id="realtime" className="section-anchor">
            <h2 className="h-section">Real-time event-driven systems</h2>
            <p className="mt-5 text-[16.5px] leading-7 text-body">
              “Real time” here means the pipeline is driven by arrivals — a new head, a log, a trace — rather than by a
              nightly batch. It does not mean a latency number. Confirmation is a separate, explicit stage. A record can be
              visible while still reversible. Downstream alerting should be able to wait for a confirmation depth the team
              chooses, and that depth will differ by chain. Idempotency keys are the chain identity of the source record,
              so a replayed head does not create a second alert.
            </p>
          </section>

          <section id="risk" className="section-anchor">
            <h2 className="h-section">Risk intelligence pipelines</h2>
            <p className="mt-5 text-[16.5px] leading-7 text-body">
              After a record is normalized and confirmed to the required depth, a second stage applies protocol context.
              Rules are boring on purpose: this role is in the admin set, this implementation hash changed, this parameter
              left an allowed range, this dependency address is new. Each match stores the rule id and the inputs. If a
              rule is later found to be wrong, historical matches can be reinterpreted without pretending the original
              match did not happen.
            </p>
          </section>

          <section id="api" className="section-anchor">
            <h2 className="h-section">API-based integration</h2>
            <p className="mt-5 text-[16.5px] leading-7 text-body">
              The integration surface is a read API and, later, a notification channel that carries the same object. Teams
              should not have to scrape a user interface. The object is versioned. Adding a field is compatible; changing
              the meaning of <span className="font-mono text-[0.92em]">kind</span> is not. There is no public base URL
              today. The sketch is here so the contract can be discussed before it is frozen.
            </p>
            <CodeFigure
              label="Idempotency key"
              caption="A stable identity for a log. Retries use the same key."
              code={`key = chainId + ":" + txHash + ":" + logIndex`}
            />
          </section>

          <section id="observability" className="section-anchor">
            <h2 className="h-section">Infrastructure observability</h2>
            <div className="mt-5 space-y-4 text-[16.5px] leading-7 text-body">
              <p>The pipeline has to expose its own health with the same seriousness it applies to protocols:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Lag between the source head and the last checkpoint.</li>
                <li>Gaps that have been detected and not yet backfilled.</li>
                <li>Decode failures, grouped by address and ABI version.</li>
                <li>Rule matches and delivery failures, as counts of work — not as a vanity uptime figure.</li>
              </ul>
              <p>
                These are internal operational signals. They are not customer-facing statistics, and none are published
                because the system is not in production.
              </p>
            </div>
          </section>

          <section id="integrity" className="section-anchor">
            <h2 className="h-section">Security and data integrity</h2>
            <div className="mt-5 space-y-4 text-[16.5px] leading-7 text-body">
              <p>
                The observation path does not hold signing keys and does not custody assets. Read credentials for chain
                data are separate from anything that could submit a transaction. Ingested records keep their source
                identity so they can be re-fetched and compared. ABI documents are versioned; a silent ABI swap is treated
                as a change of interpretation, not a formatting detail.
              </p>
              <p>
                Personal data is not part of the chain pipeline. Contact details, partnership inquiries, and CVs collected
                through this website are stored apart from chain data, with access limited to server-side credentials. See
                the Privacy Policy for that processing.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
