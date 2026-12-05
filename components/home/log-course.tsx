const lines = ["signal    role.granted", "contract  module", "block     referenced", "reason    access widened"];

export function LogCourse() {
  return (
    <figure className="log-film w-full overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_24px_70px_rgba(16,36,56,0.1)]">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <p className="text-sm font-medium text-navy">On-chain change</p>
        <p className="text-sm text-muted">OrionTrustLabs log</p>
      </div>
      <div className="px-5 pt-4">
        <div className="h-1 overflow-hidden rounded-full bg-[#e7eef3]" aria-hidden="true">
          <div className="log-playhead h-full rounded-full bg-accent" />
        </div>
      </div>
      <div className="grid items-center gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)]">
        <div className="log-source rounded-xl border border-line bg-[#f7f8fa] p-4">
          <p className="text-[12px] tracking-[0.12em] text-muted uppercase">Chain event</p>
          <p className="mt-3 text-lg font-medium text-navy">RoleGranted</p>
          <dl className="mt-3 space-y-1 font-mono text-[12.5px] text-body">
            <div className="flex justify-between gap-4">
              <dt>contract</dt>
              <dd>0x8c…a21</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>role</dt>
              <dd>ADMIN</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>block</dt>
              <dd>pending confirm</dd>
            </div>
          </dl>
        </div>
        <div className="relative hidden h-12 lg:block" aria-hidden="true">
          <div className="absolute top-1/2 right-0 left-0 h-px bg-line" />
          <span className="log-packet absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent" />
        </div>
        <div className="rounded-xl bg-navy p-4 text-sand">
          <div className="flex items-center justify-between">
            <p className="text-[12px] tracking-[0.12em] text-mist uppercase">OrionTrustLabs log</p>
            <span className="log-written text-[12px] text-mist">written</span>
          </div>
          <ul className="mt-3 space-y-2 font-mono text-[12.5px]">
            {lines.map((line) => (
              <li key={line} className="log-line">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-center text-[13px] text-muted">
        Illustrative sequence. Not a recording of a connected system.
      </figcaption>
    </figure>
  );
}
