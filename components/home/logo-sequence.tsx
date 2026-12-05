const signals = [
  { x: 28, y: 36, dx: 72, dy: 64, delay: "0s" },
  { x: 48, y: 168, dx: 52, dy: -68, delay: "0.15s" },
  { x: 176, y: 30, dx: -76, dy: 70, delay: "0.28s" },
  { x: 188, y: 150, dx: -88, dy: -50, delay: "0.08s" },
  { x: 18, y: 108, dx: 82, dy: -8, delay: "0.36s" },
  { x: 168, y: 96, dx: -68, dy: 4, delay: "0.22s" },
];

export function LogoSequence() {
  return (
    <figure className="w-full">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#071018] shadow-[0_24px_70px_rgba(7,16,24,0.28)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(47,157,255,0.18),transparent_58%)]" />
        <svg viewBox="0 0 200 200" className="relative h-full w-full" role="img" aria-label="Signals gathering into the OrionTrustLabs mark">
          <defs>
            <linearGradient id="seq-g" x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2f9dff" />
              <stop offset="0.55" stopColor="#5b6bff" />
              <stop offset="1" stopColor="#8d4dff" />
            </linearGradient>
          </defs>
          {signals.map((item) => (
            <circle key={`${item.x}-${item.y}`} className="form-signal" cx={item.x} cy={item.y} r="2.4" fill="#7eb6ff" opacity="0">
              <animate
                attributeName="cx"
                values={`${item.x};${item.x};${item.x + item.dx};${item.x + item.dx}`}
                keyTimes="0;0.12;0.42;1"
                dur="5.2s"
                begin={item.delay}
                repeatCount="indefinite"
              />
              <animate
                attributeName="cy"
                values={`${item.y};${item.y};${item.y + item.dy};${item.y + item.dy}`}
                keyTimes="0;0.12;0.42;1"
                dur="5.2s"
                begin={item.delay}
                repeatCount="indefinite"
              />
              <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.12;0.42;0.58;1" dur="5.2s" begin={item.delay} repeatCount="indefinite" />
            </circle>
          ))}
          <g className="form-mark">
            <path
              className="form-hex"
              d="M100 38 148 66v52L100 162 52 118V66L100 38Z"
              stroke="url(#seq-g)"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path className="form-fill" d="M84 78h32v6.5h-12.4V122h-7.2V84.5H84V78Z" fill="url(#seq-g)" />
            <g className="form-fill" stroke="url(#seq-g)" strokeWidth="1.2">
              <path d="M68 128 82 136 100 128 118 137 132 128M78 122 90 128M110 129 124 122" />
              <circle cx="68" cy="128" r="1.8" fill="url(#seq-g)" />
              <circle cx="82" cy="136" r="1.8" fill="url(#seq-g)" />
              <circle cx="100" cy="128" r="1.8" fill="url(#seq-g)" />
              <circle cx="118" cy="137" r="1.8" fill="url(#seq-g)" />
              <circle cx="132" cy="128" r="1.8" fill="url(#seq-g)" />
            </g>
            <g className="form-fill" fill="url(#seq-g)">
              <rect x="142" y="58" width="8" height="8" rx="1.2" />
              <rect x="152" y="50" width="6" height="6" rx="1" opacity="0.8" />
              <rect x="151" y="68" width="6.5" height="6.5" rx="1" opacity="0.7" />
            </g>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-muted">
        On-chain signals resolving into the mark. A designed sequence, not a recording of a live system.
      </figcaption>
    </figure>
  );
}
