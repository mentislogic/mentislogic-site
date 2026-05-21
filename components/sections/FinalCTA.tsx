"use client";

import { useEffect } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const CALENDLY_SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

export function FinalCTA() {
  useEffect(() => {
    if (document.querySelector(`script[src="${CALENDLY_SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = CALENDLY_SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  return (
    <SectionWrapper>
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-[36px] leading-tight text-white md:text-[48px]">
          The first conversation is a diagnostic, not a pitch.
        </h2>
        <p className="mt-6 font-body text-[18px] leading-relaxed text-[#9CA3AF]">
          Book a 30-minute Discovery Call. We&apos;ll identify your biggest
          operational constraint and determine whether there&apos;s a fit
          worth exploring. No obligation. No deck. Just a direct conversation.
        </p>
      </AnimatedSection>

      <AnimatedSection className="mx-auto mt-12 max-w-4xl">
        <div
          className="calendly-inline-widget w-full"
          data-url="https://calendly.com/fernando-mentislogic/30min"
          style={{ minWidth: "320px", height: "700px" }}
        />
      </AnimatedSection>
    </SectionWrapper>
  );
}
