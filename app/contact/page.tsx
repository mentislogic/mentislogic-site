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
  businessType: string;
  challenge: string;
  hearAboutUs: string;
  hearAboutUsOther: string;
  consentEmail: boolean;
  consentSMS: boolean;
  consentPromo: boolean;
  consentTerms: boolean;
};

const businessTypeOptions = [
  "Law Firm",
  "Accounting Firm",
  "Consulting Firm",
  "Financial Services",
  "Healthcare Practice",
  "Real Estate",
  "Other Professional Services",
  "Other",
];

const hearAboutUsOptions = [
  "Google Search",
  "Referral",
  "LinkedIn",
  "Social Media",
  "Email / Newsletter",
  "Event or Conference",
  "Other",
];

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1 block w-full rounded-md border border-white/10 bg-primary px-4 py-3 font-body text-[15px] text-white placeholder-[#6B7280] focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal";
const labelClass = "block font-body text-[13px] text-[#9CA3AF]";
const errorClass = "mt-1 font-body text-[12px] text-red-400";
const selectClass = `${inputClass} appearance-none bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10`;
const selectArrowStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
};

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<Status>("idle");
  const hearAboutUsValue = watch("hearAboutUs");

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
            <span className={labelClass}>Business Type</span>
            <select
              defaultValue=""
              {...register("businessType", { required: "Required" })}
              className={selectClass}
              style={selectArrowStyle}
            >
              <option value="" disabled>
                Select your business type
              </option>
              {businessTypeOptions.map((option) => (
                <option key={option} value={option} className="bg-primary">
                  {option}
                </option>
              ))}
            </select>
            {errors.businessType && (
              <p className={errorClass}>{errors.businessType.message}</p>
            )}
          </label>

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

          <label className="mt-5 block">
            <span className={labelClass}>How did you hear about us?</span>
            <select
              defaultValue=""
              {...register("hearAboutUs")}
              className={selectClass}
              style={selectArrowStyle}
            >
              <option value="">Select an option (optional)</option>
              {hearAboutUsOptions.map((option) => (
                <option key={option} value={option} className="bg-primary">
                  {option}
                </option>
              ))}
            </select>
          </label>

          {hearAboutUsValue === "Other" && (
            <label className="mt-5 block">
              <span className={labelClass}>Please tell us how</span>
              <input
                type="text"
                {...register("hearAboutUsOther", {
                  validate: (value) =>
                    hearAboutUsValue !== "Other" ||
                    (value ?? "").trim().length > 0 ||
                    "Please specify",
                })}
                className={inputClass}
              />
              {errors.hearAboutUsOther && (
                <p className={errorClass}>{errors.hearAboutUsOther.message}</p>
              )}
            </label>
          )}

          <div className="mt-8 flex flex-col gap-4">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                {...register("consentEmail")}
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
                {...register("consentSMS")}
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
                {...register("consentPromo")}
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
                {...register("consentTerms", {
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
            {errors.consentTerms && (
              <p className={errorClass}>{errors.consentTerms.message}</p>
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
