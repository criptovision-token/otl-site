import Link from "next/link";
import {
  Activity,
  Bell,
  Blocks,
  Building2,
  Eye,
  GitBranch,
  Landmark,
  Layers,
  Lock,
  Radio,
  ScanSearch,
  Shield,
  Workflow,
} from "lucide-react";
import { ConsoleStudy } from "@/components/home/console-study";
import { LogoFilm } from "@/components/home/logo-film";
import { ClosingBand, Container, TextLink } from "@/components/ui/primitives";
import { solutions } from "@/lib/navigation";

const iconClass = "h-5 w-5";

function Tile({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-9 w-9 items-center justify-center text-[#2a6cb8]">{children}</span>;
}

const outcomes = [
  {
    title: "See the change",
    text: "Logs, state, and calls, kept in order so a new event is distinct from a replay.",
    icon: <Activity className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Read it in context",
    text: "Roles, proxies, parameters, and dependencies attached to the contract that moved.",
    icon: <ScanSearch className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Hand it to operators",
    text: "A record of what changed, where, and why it is in scope for the team that runs the system.",
    icon: <Bell className={iconClass} aria-hidden="true" />,
  },
];

const capabilities = [
  {
    title: "Real-time on-chain monitoring",
    text: "A continuous record of the contracts a team operates, not a periodic export after something has already failed.",
    icon: <Radio className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Smart contract intelligence",
    text: "Implementation, ABI, proxy, and code hash kept beside the event. An address is not the explanation.",
    icon: <Blocks className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Protocol risk analysis",
    text: "Changes that can move funds, halt a market, or widen who is allowed to act, read against the protocol around them.",
    icon: <Shield className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Transaction and event analytics",
    text: "A normalized stream a team can filter by the market, vault, signer, or method it actually runs.",
    icon: <Workflow className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Governance and permission monitoring",
    text: "Grants, queues, executions, and upgrades, including when they are split across contracts.",
    icon: <GitBranch className={iconClass} aria-hidden="true" />,
  },
  {
    title: "Security alerting",
    text: "Delivery of those records to the people already responsible for the system. Prediction is not the claim.",
    icon: <Bell className={iconClass} aria-hidden="true" />,
  },
];

const layers = [
  ["Networks", "Public chain data: logs, traces, blocks, and selected state."],
  ["Ingestion", "Subscription, backfill, and checkpoints so a gap is visible."],
  ["Processing", "Decode, deduplicate, and normalize into a stable record."],
  ["Intelligence", "Attach roles, proxies, dependencies, and parameters."],
  ["Risk", "Classify the changes that matter operationally, with the reason."],
  ["Interfaces", "Read access and alert delivery for engineering teams."],
];

const principles = [
  ["Security by design", "Observation stays clear of secrets, signing, and custody.", <Lock className={iconClass} aria-hidden="true" key="a" />],
  ["Built to be observed", "Lag, gaps, and decode failures are part of the system, not an afterthought.", <Eye className={iconClass} aria-hidden="true" key="b" />],
  ["Modular by intent", "Ingestion, decoding, context, and delivery can change without a rewrite.", <Layers className={iconClass} aria-hidden="true" key="c" />],
  ["Open to inspection", "Schemas and the reason a signal fired can be read by the engineers who depend on them.", <ScanSearch className={iconClass} aria-hidden="true" key="d" />],
  ["Made for production", "Reorgs, upgrades, and partial ABIs are the environment, not edge cases.", <Activity className={iconClass} aria-hidden="true" key="e" />],
  ["Worked on together", "Useful monitoring is revised with the teams who know the contracts.", <Building2 className={iconClass} aria-hidden="true" key="f" />],
] as const;

const audienceIcons = [
  <Landmark className={iconClass} aria-hidden="true" key="1" />,
  <Building2 className={iconClass} aria-hidden="true" key="2" />,
  <Blocks className={iconClass} aria-hidden="true" key="3" />,
  <Layers className={iconClass} aria-hidden="true" key="4" />,
  <Workflow className={iconClass} aria-hidden="true" key="5" />,
];

export function HomePage() {
  const audiences = solutions.filter((item) => item.href !== "/solutions");

  return (
    <>
      <section className="hero-stage">
        <div className="hero-dots" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="rise lg:col-span-7">
            <p className="text-sm font-medium text-accent-deep">Blockchain infrastructure</p>
            <h1 className="mt-4 max-w-[15ch] text-[clamp(2.6rem,4.4vw,4rem)] leading-[1.05] font-medium tracking-[-0.038em] text-navy">
              Real-time blockchain security and protocol intelligence infrastructure.
            </h1>
            <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-7 text-body">
              OrionTrustLabs is building infrastructure for continuous on-chain visibility, smart contract monitoring, and
              protocol-level security intelligence — designed for organizations operating in complex blockchain environments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TextLink href="/platform">Explore Our Platform</TextLink>
              <TextLink href="/contact" variant="secondary">
                Get in Touch
              </TextLink>
            </div>
          </div>
          <div className="rise lg:col-span-5" style={{ animationDelay: "0.12s" }}>
            <LogoFilm />
          </div>
        </Container>
        <Container className="relative pb-20">
          <ConsoleStudy />
        </Container>
      </section>

      <section className="bg-white/65">
        <Container className="grid gap-4 py-16 md:grid-cols-3 md:py-24">
          {outcomes.map((item) => (
            <article key={item.title} className="flex h-full flex-col rounded-2xl border border-line bg-[#f7f8fa] p-6">
              <Tile>{item.icon}</Tile>
              <h2 className="mt-5 text-xl font-medium tracking-[-0.02em] text-navy">{item.title}</h2>
              <p className="mt-2 text-[15px] leading-6 text-body">{item.text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-[#eef3f8]/80">
        <Container className="py-16 md:py-24">
          <div className="max-w-[40rem]">
            <p className="text-sm font-medium text-accent-deep">Platform</p>
            <h2 className="mt-3 text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-navy">
              What the infrastructure is being built to do.
            </h2>
            <p className="mt-3 text-[15.5px] leading-7 text-body">
              Capabilities under development. Not a production service, and not a list of completed detections.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((item) => (
              <li key={item.title} className="flex h-full flex-col rounded-2xl border border-white/80 bg-white p-6 shadow-[0_10px_30px_rgba(12,27,42,0.04)]">
                <Tile>{item.icon}</Tile>
                <h3 className="mt-5 text-lg font-medium text-navy">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-navy text-sand">
        <Container className="py-16 md:py-24">
          <p className="text-sm text-mist">Architecture</p>
          <h2 className="mt-3 max-w-[18em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em]">
            From chain data to an interface an engineer can operate.
          </h2>
          <div className="flow-line mt-10" aria-hidden="true" />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {layers.map(([title, text], index) => (
              <li key={title} className="min-w-0">
                <p className="font-mono text-[12px] text-mist-dim">0{index + 1}</p>
                <h3 className="mt-2 text-[15px] font-medium">{title}</h3>
                <p className="mt-2 text-[13px] leading-5 text-mist">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white/65">
        <Container className="py-16 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="max-w-[16em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-navy">
              Built around the systems teams already operate.
            </h2>
            <Link href="/solutions" className="shrink-0 text-sm text-accent-deep underline underline-offset-4">
              All solutions
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {audiences.map((item, index) => (
              <li key={item.href} className="min-w-0">
                <Link
                  href={item.href}
                  className="flex h-full gap-4 rounded-2xl border border-line bg-[#f7f8fa] p-6 transition-colors duration-300 hover:border-accent hover:bg-white"
                >
                  <Tile>{audienceIcons[index]}</Tile>
                  <span>
                    <span className="block text-lg font-medium text-navy">{item.label}</span>
                    <span className="mt-1 block text-[14.5px] leading-6 text-body">{item.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-[#f7f8fa]/80">
        <Container className="py-16 md:py-24">
          <h2 className="max-w-[16em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-navy">
            Principles that constrain the build.
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {principles.map(([title, text, icon]) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-6">
                <Tile>{icon}</Tile>
                <h3 className="mt-5 text-lg font-medium text-navy">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-body">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingBand
        eyebrow="Collaboration"
        title="Building reliable blockchain infrastructure together."
        text="Protocol teams, infrastructure providers, and engineering groups can work through monitoring in concrete terms: contracts, permissions, dependencies, and the operational record around them."
        href="/contact"
        action="Start a conversation"
      />
    </>
  );
}
