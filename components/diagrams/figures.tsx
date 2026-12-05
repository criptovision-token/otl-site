import { Frame } from "@/components/ui/primitives";

export function MonitoringSurface() {
  const rows = [
    ["Proxy", "ImplementationChanged", "Upgrade path"],
    ["Vault module", "RoleGranted", "Access control"],
    ["Parameter store", "ParameterSet", "Governance"],
  ];

  return (
    <Frame
      label="Monitoring surface"
      aside="Schematic"
      note="Example signal classes. This is not connected to a live system and does not show production data."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              <th className="pb-3 font-medium">Contract</th>
              <th className="pb-3 font-medium">Change</th>
              <th className="pb-3 font-medium">Context</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[1]} className="border-t border-line">
                <td className="py-3 text-navy">{row[0]}</td>
                <td className="py-3 font-mono text-[12px] text-accent-deep">{row[1]}</td>
                <td className="py-3 text-body">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

export function DependencyMap() {
  const nodes = [
    { name: "Protocol", detail: "Core contracts" },
    { name: "Oracle", detail: "External price or data" },
    { name: "Governance", detail: "Parameter authority" },
    { name: "Admin", detail: "Roles and upgrades" },
    { name: "External protocol", detail: "Composed dependency" },
  ];

  return (
    <Frame label="Protocol surface" aside="DeFi" note="A dependency sketch. Names are roles, not integrations.">
      <ul className="space-y-2">
        {nodes.map((node, index) => (
          <li key={node.name} className="grid grid-cols-[1.5rem_1fr_auto] items-baseline gap-3 border border-line px-3 py-2">
            <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-sm text-navy">{node.name}</span>
            <span className="font-mono text-[11px] text-muted">{node.detail}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function AssetLanes() {
  const lanes = [
    { title: "Accounts", items: ["Treasury", "Operations", "External venue"] },
    { title: "Contracts", items: ["Token", "Vault", "Bridge or router"] },
    { title: "Controls", items: ["Allowances", "Roles", "Policy modules"] },
  ];

  return (
    <Frame label="Movement context" aside="Three lanes" note="The lanes are joined by an event record. Illustrative only.">
      <div className="grid gap-3 md:grid-cols-3">
        {lanes.map((lane) => (
          <div key={lane.title} className="border border-line">
            <p className="border-b border-line px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              {lane.title}
            </p>
            <ul>
              {lane.items.map((item) => (
                <li key={item} className="border-b border-line px-3 py-2 text-sm text-navy last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ServiceBoundary() {
  return (
    <Frame label="Service boundary" aside="Infrastructure teams">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="border border-line p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Remains with the operator</p>
          <ul className="mt-3 space-y-2 text-sm text-navy">
            <li>Nodes, RPC, and data access</li>
            <li>Customer traffic and SLAs</li>
            <li>Key management and signing</li>
          </ul>
        </div>
        <div className="border border-line bg-sand p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-accent-deep uppercase">Observation layer</p>
          <ul className="mt-3 space-y-2 text-sm text-navy">
            <li>Normalized change records</li>
            <li>Dependency and permission context</li>
            <li>Signals for internal review</li>
          </ul>
        </div>
      </div>
    </Frame>
  );
}

export function AssetLifecycle() {
  const stages = [
    ["Issuance", "Supply and initial holders"],
    ["Eligibility", "Allow and deny lists"],
    ["Transfer", "Restricted movement"],
    ["Administration", "Roles, pause, upgrade"],
    ["Corporate action", "Claims or distributions"],
    ["Redemption", "Exit from the asset"],
  ];

  return (
    <Frame label="Asset lifecycle" aside="Monitoring points" note="Stages describe where a monitor would look. They are not a compliance workflow.">
      <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {stages.map(([title, detail], index) => (
          <li key={title} className="bg-paper p-4">
            <p className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</p>
            <p className="mt-2 text-navy">{title}</p>
            <p className="mt-1 text-sm leading-6 text-body">{detail}</p>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export function WorkingModel() {
  const steps = [
    ["Scope the surface", "Which contracts, roles, and dependencies are in bounds."],
    ["Name the signals", "Which changes deserve an engineering review."],
    ["Agree the interface", "How records leave the pipeline: API or notification."],
    ["Review in operation", "What was noisy, missing, or late, then adjust."],
  ];

  return (
    <ol className="border-l border-line">
      {steps.map(([title, text], index) => (
        <li key={title} className="relative pb-8 pl-8 last:pb-0">
          <span className="absolute top-0.5 -left-[5px] h-2.5 w-2.5 bg-navy" />
          <p className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-1 text-lg text-navy">{title}</h3>
          <p className="mt-2 max-w-[58ch] text-body">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function IngestionSketch() {
  return (
    <Frame label="Ingestion sketch" aside="Engineering note" note="A teaching diagram. Confirmation depth and storage choices are design decisions, not measured results.">
      <ol className="grid gap-3 md:grid-cols-4">
        {[
          ["Subscribe", "New heads and logs"],
          ["Decode", "ABI and topic filters"],
          ["Confirm", "Depth before final"],
          ["Fan-out", "Store and notify"],
        ].map(([title, detail], index) => (
          <li key={title} className="border border-line px-3 py-3">
            <p className="font-mono text-[11px] text-muted">0{index + 1}</p>
            <p className="mt-2 text-sm text-navy">{title}</p>
            <p className="mt-1 text-[13px] text-body">{detail}</p>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
