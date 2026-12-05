const protocols = [
  { name: "Lending market", detail: "Roles, parameters, oracles", count: "3 open" },
  { name: "Treasury", detail: "Signers and asset paths", count: "1 open" },
  { name: "Governance", detail: "Queue and execution", count: "2 open" },
];

const signals = [
  { name: "Role granted", where: "Access control", when: "Just in" },
  { name: "Implementation replaced", where: "Proxy", when: "4 min" },
  { name: "Parameter queued", where: "Governance", when: "11 min" },
  { name: "Oracle bound", where: "Dependency", when: "26 min" },
];

export function ConsoleStudy() {
  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_30px_80px_rgba(16,36,56,0.12)]">
        <span className="scan-line" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-sm font-medium text-navy">Monitoring</span>
          </div>
          <span className="text-[13px] text-muted">Design study</span>
        </div>
        <div className="grid lg:grid-cols-[16rem_1fr]">
          <ul className="border-b border-line lg:border-r lg:border-b-0">
            {protocols.map((item) => (
              <li key={item.name} className="border-b border-line px-5 py-4 last:border-b-0">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-medium text-navy">{item.name}</p>
                  <p className="text-[12px] text-accent-deep">{item.count}</p>
                </div>
                <p className="mt-1 text-[13px] text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
          <ul>
            {signals.map((item, index) => (
              <li
                key={item.name}
                className="console-row flex items-center justify-between gap-4 border-b border-line px-5 py-4 last:border-b-0"
                style={{ animationDelay: `${index * 2.5}s` }}
              >
                <div>
                  <p className="text-sm font-medium text-navy">{item.name}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{item.where}</p>
                </div>
                <p className="text-[13px] text-muted">{item.when}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[13px] text-muted">
        Interface direction for the monitoring workspace. Not a connected system.
      </figcaption>
    </figure>
  );
}
