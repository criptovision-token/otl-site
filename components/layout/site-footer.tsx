import Link from "next/link";
import { Mark } from "@/components/brand/logo";
import { footerNav, solutions } from "@/lib/navigation";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-navy text-mist">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5 text-sand" aria-label="OrionTrustLabs, home">
            <Mark className="h-10 w-10" />
            <span className="text-[15px] font-medium tracking-[-0.03em]">OrionTrustLabs</span>
          </Link>
          <p className="mt-5 max-w-[36ch] text-sm leading-6 text-mist">
            Blockchain infrastructure for security and protocol intelligence. Built for teams operating on-chain systems.
          </p>
          <p className="mt-4 max-w-[36ch] text-[13px] leading-5 text-mist-dim">
            Platform capabilities described on this site are in development.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-mist-dim uppercase">Platform</p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerNav.platform.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mist hover:text-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-mist-dim uppercase">Solutions</p>
            <ul className="mt-4 space-y-2 text-sm">
              {solutions
                .filter((item) => item.href !== "/solutions")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-mist hover:text-sand">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-mist-dim uppercase">Company</p>
            <ul className="mt-4 space-y-2 text-sm">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-mist hover:text-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-5 text-sm text-mist-dim sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            © {site.copyrightYear} {site.name}.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="hover:text-sand">
                {site.email}
              </a>
            ) : null}
            {site.linkedin ? (
              <a href={site.linkedin} className="hover:text-sand" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-sand">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
