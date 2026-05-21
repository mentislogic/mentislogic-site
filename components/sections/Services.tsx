import {
  AdjustmentsHorizontalIcon,
  CpuChipIcon,
  BriefcaseIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: AdjustmentsHorizontalIcon,
    title: "Operations Strategy",
    body: "Build the infrastructure your growth requires. We assess your current operations, identify what's holding you back, and design scalable systems — processes, workflows, and automations — built for where you're going, not where you've been.",
  },
  {
    icon: CpuChipIcon,
    title: "AI Implementation",
    body: "Integrate AI without disrupting what works. From readiness assessment to full deployment, we identify the right tools, build the right integrations, and train your staff — so AI becomes a multiplier, not a distraction.",
  },
  {
    icon: BriefcaseIcon,
    title: "Fractional C-Suite",
    body: "Executive leadership without the executive overhead. Engage a Fractional CEO, COO, or CAIO on your terms. You get embedded strategic leadership, a clear plan with timelines and deliverables, and accountable execution — not a weekly check-in and a status report.",
  },
  {
    icon: AcademicCapIcon,
    title: "Executive Development",
    body: "Lead the business. Don't just run it. We work directly with founders, principals, and directors to sharpen decision-making, build leadership frameworks, and develop the organizational culture that retains your best people and attracts better ones.",
  },
];

export function Services() {
  return (
    <SectionWrapper id="services">
      <AnimatedSection>
        <h2 className="max-w-4xl font-display text-[36px] leading-tight text-white md:text-[48px]">
          Four disciplines. One strategic mind.
        </h2>
      </AnimatedSection>

      <AnimatedSection className="mt-16 grid gap-6 md:grid-cols-2">
        {services.map(({ icon: Icon, title, body }) => (
          <article
            key={title}
            className="group h-full rounded-md border-l-2 border-transparent bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-teal"
          >
            <Icon className="h-8 w-8 text-teal" aria-hidden="true" />
            <h3 className="mt-5 font-display text-[24px] leading-snug text-white">
              {title}
            </h3>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-[#9CA3AF]">
              {body}
            </p>
          </article>
        ))}
      </AnimatedSection>
    </SectionWrapper>
  );
}
