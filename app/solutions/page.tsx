import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageIntro } from "@/components/ui/primitives";
import { solutions } from "@/lib/navigation";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Solutions",
  description:
    "How OrionTrustLabs approaches monitoring problems for DeFi protocols, digital asset platforms, infrastructure providers, tokenization, and engineering teams.",
  path: "/solutions",
});

const rows = [
  {
    href: "/solutions/defi-protocols",
    title: "DeFi protocols",
    concern: "Admin paths, parameters, oracles, and external protocols change underneath a market that is already live.",
    use: "A record of those changes, tied to the contracts the protocol team actually ships.",
  },
  {
    href: "/solutions/digital-asset-platforms",
    title: "Digital asset platforms",
    concern: "Assets move across wallets, venues, and contracts. The operational question is whether the path was expected.",
    use: "Context around movement and control changes, without taking custody of the asset.",
  },
  {
    href: "/solutions/blockchain-infrastructure",
    title: "Blockchain infrastructure",
    concern: "Node, RPC, and data providers sit upstream of other people’s systems and still need their own view of dependency risk.",
    use: "An observation layer that stays beside the operator’s stack rather than replacing it.",
  },
  {
    href: "/solutions/tokenization",
    title: "Tokenization and real-world assets",
    concern: "Permissioned assets have issuance, eligibility, administration, and redemption events that are easy to treat as a side system.",
    use: "Monitoring points along that lifecycle. Not a legal or compliance determination.",
  },
  {
    href: "/solutions/web3-engineering",
    title: "Web3 engineering teams",
    concern: "The contracts are understood by the people who wrote them, and poorly described by a generic watcher.",
    use: "A collaboration on signals and interfaces, scoped to a real surface.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title="Different operators, the same missing record."
        lede="The audiences below do not need the same dashboard. They need a reliable account of on-chain change in the systems they already run. These pages describe that problem and the infrastructure being built toward it. They are not case studies, and they are not a list of deployments."
      />
      <Container className="py-14 md:py-20">
        <ol className="border-t border-line">
          {rows.map((row, index) => (
            <li key={row.href} className="grid gap-4 border-b border-line py-8 md:grid-cols-12">
              <p className="font-mono text-[12px] text-muted md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
              <div className="md:col-span-4">
                <h2 className="text-xl text-navy">{row.title}</h2>
                <Link href={row.href} className="mt-3 inline-block text-sm text-accent-deep">
                  Read the note
                </Link>
              </div>
              <p className="text-[15px] leading-6 text-body md:col-span-3">{row.concern}</p>
              <p className="text-[15px] leading-6 text-ink md:col-span-4">{row.use}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-muted">
          Navigation also lists these under{" "}
          <Link href={solutions[0].href} className="text-accent-deep">
            Solutions
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
