import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const painPoints = [
  {
    title: "Processes are running you.",
    body: "Your operations were built to handle where you were, not where you're going.",
  },
  {
    title: "Your team is at capacity.",
    body: "Every new initiative pulls your best people away from the work that pays the bills.",
  },
  {
    title: "AI is no longer optional.",
    body: "Your competitors are integrating it. The question isn't whether to adapt — it's whether you have the internal expertise to do it right.",
  },
];

export function Problem() {
  return (
    <SectionWrapper id="problem">
      <AnimatedSection>
        <h2 className="max-w-4xl font-display text-[36px] leading-tight text-white md:text-[48px]">
          You know what needs to change. The gap is the plan to change it.
        </h2>
        <p className="mt-6 max-w-3xl font-body text-[18px] leading-relaxed text-[#9CA3AF]">
          Your market is moving. AI is reshaping how firms operate. Your staff
          is stretched across billable work and internal initiatives that
          demand capabilities you haven&apos;t built yet. You don&apos;t need
          another meeting about the problem. You need a strategy — with a
          timeline, deliverables, and someone accountable for seeing it
          through.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-16 grid gap-6 md:grid-cols-3">
        {painPoints.map((p) => (
          <article
            key={p.title}
            className="h-full rounded-md border-l-2 border-teal bg-[#111111] p-6"
          >
            <h3 className="font-display text-[22px] leading-snug text-white">
              {p.title}
            </h3>
            <p className="mt-3 font-body text-[15px] leading-relaxed text-[#9CA3AF]">
              {p.body}
            </p>
          </article>
        ))}
      </AnimatedSection>
    </SectionWrapper>
  );
}
