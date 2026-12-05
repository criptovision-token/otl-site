const nodes = [
  { x: 78, y: 46, label: "Network" },
  { x: 210, y: 34, label: "Ingest" },
  { x: 340, y: 58, label: "Decode" },
  { x: 150, y: 128, label: "Context" },
  { x: 286, y: 146, label: "Risk" },
  { x: 410, y: 118, label: "API" },
];

const links: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [2, 4],
  [3, 4],
  [4, 5],
  [2, 5],
];

const stream = [
  "role.granted",
  "proxy.upgraded",
  "param.queued",
  "module.replaced",
  "oracle.bound",
  "pause.called",
];

export function SignalField() {
  return (
    <div className="relative border border-white/15 bg-[#091722]/70 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] text-mist-dim uppercase">
        <span>Observation field</span>
        <span className="inline-flex items-center gap-2">
          <span className="live-dot" aria-hidden="true" />
          Illustrative
        </span>
      </div>
      <div className="relative px-3 pt-3">
        <svg viewBox="0 0 480 190" className="h-auto w-full" role="img" aria-label="Schematic of networks feeding an intelligence path">
          {links.map(([from, to]) => {
            const a = nodes[from];
            const b = nodes[to];
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#9bb4c6"
                strokeWidth="1"
                className="otl-flow"
              />
            );
          })}
          {nodes.map((node, index) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="14" fill="#10283c" stroke="#d5dee6" strokeOpacity="0.55" />
              <circle
                cx={node.x}
                cy={node.y}
                r="3.5"
                fill="#e7eef3"
                className="node-live"
                style={{ animationDelay: `${index * 0.35}s`, transformOrigin: `${node.x}px ${node.y}px` }}
              />
              <text x={node.x} y={node.y + 28} textAnchor="middle" fill="#c5d3de" fontSize="10" fontFamily="IBM Plex Mono, ui-monospace, monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <ul className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
        {stream.map((item) => (
          <li key={item} className="bg-[#0c1b2a] px-3 py-2.5 font-mono text-[11px] text-mist">
            {item}
          </li>
        ))}
      </ul>
      <p className="border-t border-white/10 px-4 py-2.5 text-[12px] leading-5 text-mist-dim">
        A picture of the path under development. Not a live feed from a deployed system.
      </p>
    </div>
  );
}

const ticker = [
  "Contract upgrades",
  "Role grants",
  "Timelock queues",
  "Parameter changes",
  "Oracle dependencies",
  "Asset movements",
  "Proxy implementations",
  "Pause controls",
];

export function SignalTicker() {
  const row = [...ticker, ...ticker];
  return (
    <div className="relative border-t border-white/10">
      <div className="overflow-hidden py-3">
        <div className="marquee-track">
          {row.map((item, index) => (
            <span key={`${item}-${index}`} className="mx-6 inline-flex items-center gap-6 font-mono text-[11px] tracking-[0.14em] text-mist uppercase">
              <span className="h-1 w-1 bg-mist" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
