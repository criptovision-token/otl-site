import { Frame } from "@/components/ui/primitives";

function Row({ index, title, detail }: { index: string; title: string; detail: string }) {
  return (
    <div className="grid grid-cols-[2.2rem_1fr] gap-3 border-t border-line py-3 first:border-t-0 first:pt-0">
      <span className="pt-0.5 font-mono text-[11px] text-muted">{index}</span>
      <div>
        <p className="text-sm text-navy">{title}</p>
        <p className="mt-0.5 font-mono text-[11px] text-muted">{detail}</p>
      </div>
    </div>
  );
}

export function HeroSchematic() {
  return (
    <Frame
      label="Observation path"
      aside="Schematic"
      note="The intended path of the infrastructure under development. Not a map of a deployed system."
    >
      <div className="space-y-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">01 · Sources</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Events", "State", "Calls"].map((item) => (
              <div key={item} className="border border-line px-2 py-3 text-center font-mono text-[11px] text-navy">
                {item}
              </div>
            ))}
          </div>
        </div>
        <FlowLabel />
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">02 · Ingestion</p>
          <div className="mt-3">
            <Row index="A" title="Subscribe and backfill" detail="logs · traces · state reads" />
            <Row index="B" title="Checkpoint" detail="chain · block · log index" />
          </div>
        </div>
        <FlowLabel />
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">03 · Interpretation</p>
          <div className="mt-3">
            <Row index="C" title="Decode and normalize" detail="ABI · topics · entities" />
            <Row index="D" title="Relate the change" detail="permissions · dependencies · assets" />
          </div>
        </div>
        <FlowLabel />
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">04 · Interfaces</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {["Signals", "Alerts", "Read APIs"].map((item) => (
              <div key={item} className="border border-line bg-sand px-2 py-3 text-center text-[13px] text-navy">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function FlowLabel() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <svg viewBox="0 0 120 12" className="h-3 w-full text-accent">
        <line x1="0" y1="6" x2="112" y2="6" stroke="currentColor" strokeWidth="1" className="otl-flow" />
        <path d="M108 2.5 116 6 108 9.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}

const layers = [
  { id: "01", title: "Blockchain networks", text: "Public chain data: logs, traces, blocks, and selected state." },
  { id: "02", title: "Data ingestion", text: "Subscription, backfill, and checkpoints so gaps can be detected." },
  { id: "03", title: "Event processing", text: "Decode, deduplicate, and normalize records into a stable shape." },
  { id: "04", title: "Intelligence engine", text: "Attach protocol context: roles, proxies, dependencies, parameters." },
  { id: "05", title: "Risk analysis", text: "Classify changes that matter operationally, with the reason attached." },
  { id: "06", title: "APIs and interfaces", text: "Read interfaces and alert delivery for engineering teams." },
];

export function ArchitecturePipeline() {
  return (
    <div>
      <ol className="hidden gap-3 lg:grid lg:grid-cols-6">
        {layers.map((layer, index) => (
          <li key={layer.id} className="relative">
            {index < layers.length - 1 ? (
              <svg viewBox="0 0 80 8" className="absolute top-[5px] left-[12px] -z-0 h-2 w-[calc(100%+0.75rem)] text-mist" aria-hidden="true">
                <line x1="0" y1="4" x2="80" y2="4" stroke="currentColor" strokeWidth="1" className="otl-flow" />
              </svg>
            ) : null}
            <span
              className="node-live relative z-10 block h-2.5 w-2.5 bg-sand"
              style={{ animationDelay: `${index * 0.28}s` }}
            />
            <p className="mt-4 font-mono text-[11px] text-mist-dim">{layer.id}</p>
            <h3 className="mt-2 text-sm leading-5 text-sand">{layer.title}</h3>
          </li>
        ))}
      </ol>
      <ol className="space-y-4 lg:hidden">
        {layers.map((layer) => (
          <li key={layer.id} className="border-l border-white/20 pl-4">
            <p className="font-mono text-[11px] text-mist-dim">{layer.id}</p>
            <h3 className="mt-1 text-sand">{layer.title}</h3>
            <p className="mt-1 text-sm leading-6 text-mist">{layer.text}</p>
          </li>
        ))}
      </ol>
      <dl className="mt-12 hidden gap-x-8 gap-y-8 lg:grid lg:grid-cols-2">
        {layers.map((layer) => (
          <div key={layer.id} className="border-t border-white/15 pt-4">
            <dt className="text-sand">
              <span className="mr-3 font-mono text-[11px] text-mist-dim">{layer.id}</span>
              {layer.title}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-mist">{layer.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
