import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { blocks, updated } from "@/lib/legal/terms";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The legal terms for using the Mentis Logic Consulting website and services, including our SMS text messaging program.",
  alternates: { canonical: "/terms-of-service" },
};

export default function Page() {
  return <LegalPage title="Terms of Service" updated={updated} blocks={blocks} />;
}
