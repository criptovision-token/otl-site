import type { Metadata } from "next";
import { DependencyMap } from "@/components/diagrams/figures";
import { ClosingBand, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "DeFi Protocols",
  description:
    "Monitoring problems for DeFi protocols: admin paths, parameters, oracles, and external dependencies. An infrastructure direction from OrionTrustLabs.",
  path: "/solutions/defi-protocols",
});

const surfaces = [
  ["Admin and upgrades", "Owners, guardians, proxies, and module routers.", "A new implementation changes the market without a token transfer."],
  ["Parameters", "Fees, caps, collateral factors, rate models.", "A value inside an allowed type can still be outside the runbook."],
  ["Oracles and data", "Price feeds and their admin keys.", "The protocol’s risk moves when the dependency moves."],
  ["External protocols", "Pools, bridges, and lending markets composed in.", "A pause or exploit next door is a local incident."],
  ["Asset flow", "Vault shares, debt, and liquidations.", "The question is whether the path matches the one the team expects."],
];

export default function DefiPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · DeFi protocols"
        title="The market keeps running while the admin surface changes."
        lede="DeFi protocols are compositions. A lending market, a stablecoin, or an exchange is a set of contracts plus the systems they trust. Monitoring has to follow that composition, not a single token address."
      />

      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="space-y-4 text-[16.5px] leading-7 text-body lg:col-span-7">
          <h2 className="h-section">The operating problem</h2>
          <p>
            Protocol teams can usually explain an incident after the trace is in front of them. The harder interval is the
            one before anyone is looking: a role granted to a new automation, a parameter pushed through governance, an
            oracle admin rotated, a module added to a router. Each of those can be legitimate. Each of them is also how
            serious failures start.
          </p>
          <p>
            Public explorers show the transaction. They do not know which roles your runbook treats as sensitive, or which
            external protocol you are unwilling to fail with. That knowledge lives with the engineering team. The
            infrastructure has to accept it as configuration, not guess it from a token list.
          </p>
        </div>
        <div className="lg:col-span-5">
          <DependencyMap />
        </div>
      </Container>

      <section className="border-t border-line bg-paper">
        <Container className="py-16">
          <h2 className="h-section">Surfaces worth watching</h2>
          <p className="lede mt-4">
            A capability, in this setting, is a declared surface plus a reason to care. Nothing in the table is a detector
            shipping today.
          </p>
          <div className="mt-8 overflow-x-auto border border-line">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-sand font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Surface</th>
                  <th className="px-4 py-3 font-medium">What changes</th>
                  <th className="px-4 py-3 font-medium">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                {surfaces.map((row) => (
                  <tr key={row[0]} className="border-t border-line align-top">
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-3 text-ink">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="h-section">An integration, drawn plainly</h2>
        </div>
        <ol className="space-y-6 lg:col-span-8">
          {[
            ["Contracts in the protocol", "The addresses, proxies, and modules the team already deploys. The list is theirs."],
            ["Events and state in scope", "Roles, upgrades, parameters, and the dependencies named above. Not every log."],
            ["Observation pipeline", "Ingest, decode, attach the protocol model, and keep the raw reference."],
            ["Where the team already works", "A read interface or, later, a notification into the existing on-call path. Illustrative, not connected."],
          ].map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-5">
              <span className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg text-navy">{title}</h3>
                <p className="mt-2 text-body">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <section className="border-t border-line bg-sand">
        <Container className="py-16">
          <h2 className="h-section">What a team would use it for</h2>
          <div className="mt-8 space-y-8">
            {[
              ["A parameter leaves the runbook", "Governance executes a collateral-factor change that is technically valid and operationally surprising. The record is the execution, the previous value, and the timelock that queued it."],
              ["An admin path widens", "A role is granted to a fresh address, or a guardian is rotated. The useful alert names the role and the contract, and points at the transaction. It does not declare the grant malicious."],
              ["A dependency moves", "An oracle or an external market the protocol composes with changes admin or pauses. The protocol team hears about it because the dependency was in the model, not because someone was watching a social channel."],
            ].map(([title, text], index) => (
              <article key={title}>
                <p className="font-mono text-[12px] text-muted">Use {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl text-navy">{title}</h3>
                <p className="mt-3 max-w-[70ch] text-[16px] leading-7 text-body">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-[70ch] border-t border-line pt-6 text-[15.5px] leading-7 text-ink">
            The operational benefit, if the pipeline is doing its job, is a shorter distance between a meaningful change and
            the person who can judge it. It is not a promise of prevented losses, and it does not replace the protocol’s own
            tests, audits, or incident process.
          </p>
        </Container>
      </section>

      <ClosingBand
        title="Bring a protocol surface, not a slide."
        text="The useful conversation starts from contracts you operate: which roles matter, which parameters are allowed to move, and which external systems you are coupled to."
      />
    </>
  );
}
