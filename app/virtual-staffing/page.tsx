import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, UserCheck, GraduationCap } from "lucide-react";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Virtual Staffing",
  description:
    "Positioning, recruiting, and training for virtual team members, built into your operating strategy and measured by KPIs.",
  alternates: { canonical: "/virtual-staffing" },
};

const pillars = [
  {
    icon: Compass,
    title: "Position the Role",
    body: "Define the seat before the hire: scope, reporting line, KPIs, and where a virtual team member fits in your operating model. Most staffing failures start with a vague role.",
  },
  {
    icon: UserCheck,
    title: "Recruit and Vet",
    body: "Structured screening for skills, communication, and reliability, benchmarked against a written role scorecard. You meet candidates who are built for the work, not a stack of resumes.",
  },
  {
    icon: GraduationCap,
    title: "Train and Hold Accountable",
    body: "Onboarding, documented procedures, and performance scorecards from day one. Training and KPI reviews stay attached to the seat, so output does not depend on any single person.",
  },
];

const steps = [
  { n: "01", title: "Scope", body: "We map the work, set the KPIs, and decide which functions should be staffed virtually." },
  { n: "02", title: "Source", body: "We recruit and vet against the scorecard and present qualified candidates." },
  { n: "03", title: "Train and Measure", body: "We onboard, train, and track performance against agreed KPIs." },
];

export default function VirtualStaffingPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-black">
          <Image
            src="/media/services-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30 grayscale"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 pt-44 pb-24 text-center">
          <h1 className="text-h1 font-heading text-white mb-8 animate-fade-up tracking-tight">
            Virtual Staffing, Built Into the Strategy.
          </h1>
          <p className="text-h4 font-heading font-light text-white/90 mb-12 max-w-3xl mx-auto">
            Hiring is where good strategy stalls. We position, recruit, and train virtual team members so the roles
            you create get filled and perform.
          </p>
          <Link
            href="/contact"
            className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center"
          >
            Book a Discovery Call
          </Link>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-h2 font-heading mb-4 text-center">Three disciplines. One accountable seat.</h2>
          <p className="text-body text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Staffing sits inside your operating plan, not beside it.
          </p>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="glass-white hover-lift rounded-sm p-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 border border-gray-100 mb-6">
                  <Icon size={22} className="text-black" />
                </div>
                <h3 className="text-h3 font-heading mb-4">{title}</h3>
                <p className="text-body text-gray-700">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-h2 font-heading mb-16 text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map(({ n, title, body }) => (
              <div key={n}>
                <p className="font-heading font-light text-gray-300 mb-4" style={{ fontSize: "4rem", lineHeight: 1 }}>
                  {n}
                </p>
                <h3 className="text-h4 font-heading mb-3">{title}</h3>
                <p className="text-body text-gray-700">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-heading mb-8">Build the team behind the plan.</h2>
          <p className="text-body mb-12 opacity-90">
            Book a 30-minute Discovery Call. We will identify the roles holding your growth back and whether virtual
            staffing is the right fit.
          </p>
          <Link
            href="/contact"
            className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center"
          >
            Book a Discovery Call
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
