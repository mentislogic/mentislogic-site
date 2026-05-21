"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/Button";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  challenge: string;
  consentMarketing: boolean;
  consentSmsTransactional: boolean;
  consentSmsPromotional: boolean;
  acceptTerms: boolean;
};

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1 block w-full rounded-md border border-white/10 bg-primary px-4 py-3 font-body text-[15px] text-white placeholder-[#6B7280] focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal";
const labelClass = "block font-body text-[13px] text-[#9CA3AF]";
const errorClass = "mt-1 font-body text-[12px] text-red-400";

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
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
    <main className="min-h-screen bg-primary">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-[40px] leading-tight text-white md:text-[56px]">
            Let&apos;s Talk.
          </h1>
          <p className="mt-4 font-body text-[18px] leading-relaxed text-[#9CA3AF]">
            Fill out the form below and we will be in touch within one business day.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mx-auto mt-12 max-w-[600px] rounded-md bg-[#111111] p-12"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>First Name</span>
              <input
                type="text"
                autoComplete="given-name"
                {...register("firstName", { required: "Required" })}
                className={inputClass}
              />
              {errors.firstName && (
                <p className={errorClass}>{errors.firstName.message}</p>
              )}
            </label>
            <label className="block">
              <span className={labelClass}>Last Name</span>
              <input
                type="text"
                autoComplete="family-name"
                {...register("lastName", { required: "Required" })}
                className={inputClass}
              />
              {errors.lastName && (
                <p className={errorClass}>{errors.lastName.message}</p>
              )}
            </label>
          </div>

          <label className="mt-5 block">
            <span className={labelClass}>Email Address</span>
            <input
              type="email"
              autoComplete="email"
              {...register("email", {
                required: "Required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </label>

          <label className="mt-5 block">
            <span className={labelClass}>Phone Number</span>
            <input
              type="tel"
              autoComplete="tel"
              {...register("phone", { required: "Required" })}
              className={inputClass}
            />
            {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
          </label>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Company Name</span>
              <input
                type="text"
                autoComplete="organization"
                {...register("company", { required: "Required" })}
                className={inputClass}
              />
              {errors.company && (
                <p className={errorClass}>{errors.company.message}</p>
              )}
            </label>
            <label className="block">
              <span className={labelClass}>Job Title</span>
              <input
                type="text"
                autoComplete="organization-title"
                {...register("jobTitle", { required: "Required" })}
                className={inputClass}
              />
              {errors.jobTitle && (
                <p className={errorClass}>{errors.jobTitle.message}</p>
              )}
            </label>
          </div>

          <label className="mt-5 block">
            <span className={labelClass}>
              What is your biggest operational challenge right now?
            </span>
            <textarea
              rows={5}
              {...register("challenge", { required: "Required" })}
              className={`${inputClass} resize-y`}
            />
            {errors.challenge && (
              <p className={errorClass}>{errors.challenge.message}</p>
            )}
          </label>

          <div className="mt-8 flex flex-col gap-4">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register("consentMarketing")}
                className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-teal"
              />
              <span className="font-body text-[12px] leading-relaxed text-[#9CA3AF]">
                I consent to receive emails and calls at the telephone number
                provided, which may include automated dialing equipment or
                artificial or prerecorded voices, from Mentis Logic Consulting
                for marketing purposes. My consent is not a condition of
                purchase or service. I may revoke consent at any time by
                replying STOP.
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register("consentSmsTransactional")}
                className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-teal"
              />
              <span className="font-body text-[12px] leading-relaxed text-[#9CA3AF]">
                I consent to receive transactional and informational SMS
                communications from Mentis Logic Consulting. Message frequency
                may vary. Message and data rates may apply. Reply HELP for help
                or STOP to opt out.
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register("consentSmsPromotional")}
                className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-teal"
              />
              <span className="font-body text-[12px] leading-relaxed text-[#9CA3AF]">
                I consent to receive promotional SMS communications from Mentis
                Logic Consulting. Message frequency may vary. Message and data
                rates may apply. Reply HELP for help or STOP to opt out.
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register("acceptTerms", {
                  required:
                    "You must accept the Terms of Service and Privacy Policy.",
                })}
                className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-teal"
              />
              <span className="font-body text-[12px] leading-relaxed text-[#9CA3AF]">
                I accept the{" "}
                <Link
                  href="/terms-of-service"
                  className="text-teal hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-teal hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.acceptTerms && (
              <p className={errorClass}>{errors.acceptTerms.message}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={status === "submitting"}
            className="mt-8 w-full"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </Button>

          <p className="mt-4 text-center font-body text-[12px] text-[#6B7280]">
            By submitting, you agree to our{" "}
            <Link href="/privacy-policy" className="text-teal hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          {status === "success" && (
            <p className="mt-4 text-center font-body text-[14px] text-teal">
              Thanks — we&apos;ll be in touch within one business day.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-center font-body text-[14px] text-red-400">
              Something went wrong. Please try again or email us directly.
            </p>
          )}
        </form>
      </div>
      <Footer />
    </main>
  );
}
