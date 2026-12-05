import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: {
    absolute: "OrionTrustLabs — Real-time blockchain security and protocol intelligence",
  },
  description:
    "OrionTrustLabs is building infrastructure for continuous on-chain visibility, smart contract monitoring, and protocol-level security intelligence.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "OrionTrustLabs — Real-time blockchain security and protocol intelligence",
    description:
      "Infrastructure for continuous on-chain visibility, smart contract monitoring, and protocol-level security intelligence.",
    url: "/",
  },
};

export default function Page() {
  return <HomePage />;
}
