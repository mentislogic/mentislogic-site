import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const stats = [
  {
    value: "2x+",
    body: "A professional services firm more than doubled their monthly client volume in under 12 months through operational restructuring and intake strategy.",
  },
  {
    value: "3x",
    body: "A client engagement delivered a 3x increase in paid consultations and seven figures in new revenue within the first year of the engagement.",
  },
  {
    value: "Retained",
    body: "Hiring strategies and staff retention frameworks deployed across multiple engagements — reducing turnover and building teams that scale.",
  },
];

export function Proof() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <h2 className="max-w-4xl font-display text-[36px] leading-tight text-white md:text-[48px]">
          A different kind of engagement.
        </h2>
        <p className="mt-6 max-w-3xl font-body text-[18px] leading-relaxed text-[#9CA3AF]">
          Most consultants charge a retainer, show up once a week, and send you
          a summary email. At Mentis Logic, every engagement starts with a
          structured assessment and ends with a proposal — scope, timeline, and
          deliverables defined before work begins. That alignment produces
          better conversations, more substantive work, and results you can
          measure.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-16 grid gap-6 md:grid-cols-3">
        {stats.map(({ value, body }) => (
          <article
            key={value}
            className="h-full rounded-md bg-[#111111] p-8"
          >
            <div className="font-display text-[56px] leading-none text-teal">
              {value}
            </div>
            <p className="mt-4 font-body text-[15px] leading-relaxed text-[#9CA3AF]">
              {body}
            </p>
          </article>
        ))}
      </AnimatedSection>
    </SectionWrapper>
  );
}
