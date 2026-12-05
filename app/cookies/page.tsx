import type { Metadata } from "next";
import Link from "next/link";
import { Container, LegalNotice } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description: "OrionTrustLabs does not use advertising or analytics cookies on this website.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="eyebrow">Legal · Draft</p>
      <h1 className="h-page mt-4">Cookie Policy</h1>
      <p className="mt-4 font-mono text-[12px] text-muted">Working draft · December 2026</p>
      <div className="mt-6 max-w-[72ch]">
        <LegalNotice />
        <div className="prose-article mt-8">
          <p>
            This website does not set analytics, advertising, or other non-essential cookies. There is no cookie banner,
            because there is no optional tracking to accept or refuse.
          </p>
          <p>
            Forms are submitted to the site itself. They do not drop a tracking cookie. Rate limiting keeps a short-lived
            counter in server memory and does not store it in the browser. The hosting provider may record ordinary
            connection logs, which are described in the <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            If a future version of the site adds a technology that requires consent — for example, analytics — this page
            will be updated and a consent mechanism will be added before that technology runs.
          </p>
        </div>
      </div>
    </Container>
  );
}
