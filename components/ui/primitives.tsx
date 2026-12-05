import Link from "next/link";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function PageIntro({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <Container className="relative grid gap-8 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-page mt-4">{title}</h1>
          <p className="lede mt-6">{lede}</p>
          {children}
        </div>
      </Container>
    </header>
  );
}

export function Stage({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">{children}</p>;
}

type Tone = "light" | "dark";

const tones: Record<Tone, { primary: string; secondary: string }> = {
  light: { primary: "otl-btn-light otl-btn-primary", secondary: "otl-btn-light otl-btn-secondary" },
  dark: { primary: "otl-btn-dark otl-btn-primary", secondary: "otl-btn-dark otl-btn-secondary" },
};

export function TextLink({
  href,
  children,
  tone = "light",
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={`otl-btn inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[14px] ${tones[tone][variant]}`}
    >
      {children}
      <span className="otl-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

export function Frame({
  label,
  aside,
  children,
  note,
  dark = false,
}: {
  label: string;
  aside?: string;
  children: React.ReactNode;
  note?: string;
  dark?: boolean;
}) {
  return (
    <figure className={`relative border ${dark ? "border-white/15 bg-navy-2" : "border-line bg-paper"}`}>
      <span className={`absolute -top-px -left-px h-2 w-2 border-t border-l ${dark ? "border-mist" : "border-navy"}`} />
      <span className={`absolute -top-px -right-px h-2 w-2 border-t border-r ${dark ? "border-mist" : "border-navy"}`} />
      <span className={`absolute -bottom-px -left-px h-2 w-2 border-b border-l ${dark ? "border-mist" : "border-navy"}`} />
      <span className={`absolute -right-px -bottom-px h-2 w-2 border-r border-b ${dark ? "border-mist" : "border-navy"}`} />
      <figcaption
        className={`flex items-center justify-between gap-4 border-b px-4 py-2.5 font-mono text-[10px] tracking-[0.16em] uppercase ${
          dark ? "border-white/10 text-mist-dim" : "border-line text-muted"
        }`}
      >
        <span>{label}</span>
        {aside ? <span>{aside}</span> : null}
      </figcaption>
      <div className="p-4 sm:p-5">{children}</div>
      {note ? (
        <p className={`border-t px-4 py-2.5 text-[12.5px] leading-5 ${dark ? "border-white/10 text-mist-dim" : "border-line text-muted"}`}>
          {note}
        </p>
      ) : null}
    </figure>
  );
}

export function CodeFigure({
  label,
  code,
  caption,
}: {
  label: string;
  code: string;
  caption?: string;
}) {
  return (
    <figure className="my-8 border border-line">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line bg-sand px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
        <span>{label}</span>
        <span>Illustrative</span>
      </figcaption>
      <pre className="overflow-x-auto bg-navy px-4 py-4 font-mono text-[12.5px] leading-6 text-[#e4ebf0]">
        <code>{code}</code>
      </pre>
      {caption ? <p className="border-t border-line px-4 py-3 text-sm leading-6 text-body">{caption}</p> : null}
    </figure>
  );
}

export function ClosingBand({
  eyebrow = "Collaboration",
  title,
  text,
  href = "/contact",
  action = "Get in Touch",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
  action?: string;
}) {
  return (
    <section className="bg-navy text-sand">
      <Container className="relative grid gap-8 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-8">
          <p className="text-sm text-mist">{eyebrow}</p>
          <h2 className="mt-4 max-w-[16em] text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-medium tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-5 max-w-[58ch] text-[16.5px] leading-7 text-mist">{text}</p>
        </div>
        <div className="flex items-end md:col-span-4 md:justify-end">
          <TextLink href={href} tone="dark">
            {action}
          </TextLink>
        </div>
      </Container>
    </section>
  );
}

export function LegalNotice() {
  return (
    <p className="border border-[#e2d2bf] bg-[#f7f1e8] px-4 py-3 text-sm leading-6 text-ink">
      Draft for professional review. This text is a working document. It is not legal advice.
      The legal entity name, registered office, and any representative details have to be confirmed before publication.
    </p>
  );
}
