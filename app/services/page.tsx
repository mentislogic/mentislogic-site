import Link from "next/link";
import { Footer } from "@/components/sections/Footer";

export const metadata = {
  title: "Services — Mentis Logic",
};

export default function ServicesPage() {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-primary px-6 text-mint">
        <div className="max-w-2xl text-center">
          <h1 className="font-display text-5xl text-mint md:text-6xl">
            Our Services
          </h1>
          <p className="mt-6 font-body text-lg text-mint/70">
            Detailed service pages coming soon. In the meantime, explore what we
            offer below.
          </p>
          <Link
            href="/#services"
            className="mt-10 inline-flex items-center justify-center rounded-md bg-teal px-6 py-3 font-body font-medium text-primary transition-transform duration-200 ease-out hover:scale-105 hover:bg-teal/90 active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            View Services Overview
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
