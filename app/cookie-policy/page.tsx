import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { blocks, updated } from "@/lib/legal/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Mentis Logic Consulting uses cookies and similar technologies on its website.",
  alternates: { canonical: "/cookie-policy" },
};

export default function Page() {
  return <LegalPage title="Cookie Policy" updated={updated} blocks={blocks} />;
}
