import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";

const credentials = [
  "Former Director at a Tech Giant",
  "Mindvalley Certified Life Coach",
  "Bilingual: English and Spanish",
];

export function FounderSection() {
  return (
    <section id="founder" className="py-32 px-6 lg:px-12 bg-black text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-caption uppercase tracking-[0.3em] text-white/50 mb-12 text-center md:text-left">
          The Founder
        </p>
        <div className="grid md:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div className="md:col-span-2">
            <div className="relative aspect-square w-full max-w-md mx-auto overflow-hidden rounded-sm border border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
              <Image
                src="/media/founder.jpg"
                alt="Fernando Enriquez, Founder and Chief Strategist of Mentis Logic Consulting"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-h2 font-heading mb-2">Fernando Enriquez</h2>
            <p className="text-small uppercase tracking-widest text-gold mb-10">
              Founder and Chief Strategist
            </p>

            <div className="space-y-6 text-body text-white/80 font-light">
              <p>
                Two decades inside the machinery of growth: directing operations, building leadership benches, and
                developing people across enterprise technology and professional services firms. Fernando leads with a
                firm and fair hand, pairing operational acumen with the accountability that makes strategy stick.
              </p>
              <p>
                Today he embeds with founders and managing partners as a Chief Strategist and fractional COO,
                turning scattered effort into KPI-driven, cross-department execution. He designs the system, trains
                the team that runs it, and owns the outcome.
              </p>
            </div>

            <div className="mt-10 flex items-end gap-5 border-y border-white/15 py-8">
              <span className="font-heading font-light leading-none" style={{ fontSize: "clamp(3.5rem, 8vw, 5.5rem)" }}>
                20+
              </span>
              <span className="text-small text-white/70 pb-2 max-w-xs">
                years directing operations, leaders, and people, from tech giants to professional services firms.
              </span>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-3">
              {credentials.map((c) => (
                <li
                  key={c}
                  className="glass-charcoal rounded-sm px-4 py-2 text-caption uppercase tracking-wider text-white/90"
                >
                  {c}
                </li>
              ))}
              <li>
                <Image
                  src="/media/clio-badge.png"
                  alt="Clio Certified Consultant badge, Clio Academy"
                  width={640}
                  height={640}
                  className="h-24 w-24 rounded-sm"
                />
              </li>
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.linkedin.com/in/ferrrenriquez"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-flex items-center justify-center gap-2"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <Link
                href="/contact"
                className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center"
              >
                Book a Discovery Call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
