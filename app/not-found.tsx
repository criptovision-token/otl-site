import type { Metadata } from "next";
import Link from "next/link";
import { Container, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested page is not part of the OrionTrustLabs site.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32">
      <p className="eyebrow">404</p>
      <h1 className="h-page mt-4">This page is not on the site.</h1>
      <p className="lede mt-6">The address does not match a published page. The link may be out of date.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <TextLink href="/">Back to home</TextLink>
        <Link href="/contact" className="self-center text-sm text-accent-deep">
          Contact
        </Link>
      </div>
    </Container>
  );
}
