import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { blocks, updated } from "@/lib/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mentis Logic Consulting collects, uses, and protects your personal information, including SMS text messaging.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPage title="Privacy Policy" updated={updated} blocks={blocks} />;
}
