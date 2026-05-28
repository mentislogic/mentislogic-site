"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

type FormValues = {
  firstName: string;
  email: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export function LeadMagnet() {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#111111]">
      <SectionWrapper>
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[36px] leading-tight text-white md:text-[48px]">
            Find out if your firm is built to grow — or just built to run.
          </h2>
          <p className="mt-6 font-body text-[18px] leading-relaxed text-[#9CA3AF]">
            The Scale-Ready Assessment is a focused diagnostic — 10 questions
            covering market adaptation, AI readiness, operational capacity, and
            staff infrastructure. It takes five minutes. Most founders find it
            clarifying in ways a two-hour strategy session doesn&apos;t.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 flex flex-col gap-4 text-left"
          >
            <label className="block">
              <span className="font-body text-[13px] text-[#9CA3AF]">
                First name
              </span>
              <input
                type="text"
                required
                {...register("firstName")}
                className="mt-1 block w-full rounded-md border border-white/10 bg-primary px-4 py-3 font-body text-[15px] text-white placeholder-[#6B7280] focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
              />
            </label>
            <label className="block">
              <span className="font-body text-[13px] text-[#9CA3AF]">
                Email address
              </span>
              <input
                type="email"
                required
                {...register("email")}
                className="mt-1 block w-full rounded-md border border-white/10 bg-primary px-4 py-3 font-body text-[15px] text-white placeholder-[#6B7280] focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
              />
            </label>
            <Button
              type="submit"
              variant="primary"
              disabled={status === "submitting"}
              className="mt-2"
            >
              {status === "submitting" ? "Sending..." : "Get the Free Assessment"}
            </Button>
            {status === "success" && (
              <p className="font-body text-[14px] text-teal">
                Your assessment is on its way. Check your inbox in the next few
                minutes.
              </p>
            )}
            {status === "error" && (
              <p className="font-body text-[14px] text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
          </form>

          <p className="mt-6 font-body text-[13px] text-[#6B7280]">
            Delivered to your inbox. No pitch. No follow-up sequence. Just the
            assessment.
          </p>
        </AnimatedSection>
      </SectionWrapper>
    </div>
  );
}
