"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import Link from "next/link";
import { Linkify } from "./Linkify";
import { SMS_CONSENT_PROMOTIONAL, SMS_CONSENT_TRANSACTIONAL } from "@/lib/legal/consent";

// Field names match the existing /api/contact route exactly.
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
  "w-full px-5 py-4 rounded-sm border border-gray-300 bg-white focus:outline-none focus:border-black transition-colors text-body";
const labelClass = "block text-small uppercase tracking-wider text-gray-700 mb-2";
const errorClass = "mt-1 text-caption text-red-600";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { consentSMS: false, consentPromo: false, consentTerms: false },
  });
  const [status, setStatus] = useState<Status>("idle");
  const hearAboutUsValue = watch("hearAboutUs");

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // consentEmail is retained for the API contract; the email/auto-dialer
        // checkbox was retired with the Dec 3, 2026 policy update.
        body: JSON.stringify({ ...data, consentEmail: false }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="glass-white rounded-sm p-12 md:p-16 text-center animate-fade-up" role="status">
        <h2 className="text-h2 font-heading mb-6">Request Received</h2>
        <p className="text-body text-gray-700 mb-8">
          We&apos;ll be in touch within one business day to schedule your Discovery Call. A confirmation is on its
          way to your inbox.
        </p>
        <p className="text-small text-gray-600">The first conversation is a diagnostic, not a pitch.</p>
      </div>
    );
  }

  return (
    <div className="glass-white rounded-sm p-8 md:p-12">
      <h2 className="text-h3 font-heading mb-8">Get in Touch</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className={labelClass}>First Name *</label>
            <input id="firstName" type="text" autoComplete="given-name" className={inputClass}
              {...register("firstName", { required: "Required" })} />
            {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className={labelClass}>Last Name *</label>
            <input id="lastName" type="text" autoComplete="family-name" className={inputClass}
              {...register("lastName", { required: "Required" })} />
            {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email *</label>
          <input id="email" type="email" autoComplete="email" className={inputClass}
            {...register("email", {
              required: "Required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>Phone Number *</label>
          <input id="phone" type="tel" autoComplete="tel" className={inputClass}
            {...register("phone", { required: "Required" })} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="company" className={labelClass}>Company *</label>
            <input id="company" type="text" autoComplete="organization" className={inputClass}
              {...register("company", { required: "Required" })} />
            {errors.company && <p className={errorClass}>{errors.company.message}</p>}
          </div>
          <div>
            <label htmlFor="jobTitle" className={labelClass}>Job Title *</label>
            <input id="jobTitle" type="text" autoComplete="organization-title" className={inputClass}
              {...register("jobTitle", { required: "Required" })} />
            {errors.jobTitle && <p className={errorClass}>{errors.jobTitle.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="businessType" className={labelClass}>Business Type *</label>
          <select id="businessType" defaultValue="" className={inputClass}
            {...register("businessType", { required: "Required" })}>
            <option value="" disabled>Please select</option>
            {businessTypeOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errors.businessType && <p className={errorClass}>{errors.businessType.message}</p>}
        </div>

        <div>
          <label htmlFor="challenge" className={labelClass}>
            What is your biggest operational challenge right now? *
          </label>
          <textarea id="challenge" rows={5} className={`${inputClass} resize-none`}
            {...register("challenge", { required: "Required" })} />
          {errors.challenge && <p className={errorClass}>{errors.challenge.message}</p>}
        </div>

        <div>
          <label htmlFor="hearAboutUs" className={labelClass}>How did you hear about us?</label>
          <select id="hearAboutUs" defaultValue="" className={inputClass} {...register("hearAboutUs")}>
            <option value="">Select an option (optional)</option>
            {hearAboutUsOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        {hearAboutUsValue === "Other" && (
          <div>
            <label htmlFor="hearAboutUsOther" className={labelClass}>Please tell us how</label>
            <input id="hearAboutUsOther" type="text" className={inputClass}
              {...register("hearAboutUsOther", {
                validate: (v) => (v ?? "").trim().length > 0 || "Please specify",
              })} />
            {errors.hearAboutUsOther && <p className={errorClass}>{errors.hearAboutUsOther.message}</p>}
          </div>
        )}

        {/* SMS opt-in. Wording is verbatim from the Dec 3, 2026 legal doc.
            Both boxes are unchecked by default and are not required. */}
        <fieldset className="space-y-4 pt-2">
          <legend className="sr-only">Text message preferences</legend>
          <label className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-black"
              {...register("consentSMS")} />
            <span className="text-caption text-gray-600 leading-relaxed tracking-normal">
              <Linkify text={SMS_CONSENT_TRANSACTIONAL} />
            </span>
          </label>
          <label className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-black"
              {...register("consentPromo")} />
            <span className="text-caption text-gray-600 leading-relaxed tracking-normal">
              <Linkify text={SMS_CONSENT_PROMOTIONAL} />
            </span>
          </label>
        </fieldset>

        <div className="pt-2">
          <label className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-black"
              {...register("consentTerms", {
                required: "You must accept the Terms of Service and Privacy Policy.",
              })} />
            <span className="text-caption text-gray-600 leading-relaxed tracking-normal">
              I accept the{" "}
              <Link href="/terms-of-service" className="underline underline-offset-2">Terms of Service</Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>. *
            </span>
          </label>
          {errors.consentTerms && <p className={errorClass}>{errors.consentTerms.message}</p>}
        </div>

        <button type="submit" disabled={status === "submitting"} className="btn-secondary w-full disabled:opacity-60">
          {status === "submitting" ? "Sending..." : "Request a Discovery Call"}
        </button>
        <p className="text-caption text-gray-500 text-center">We respond within one business day.</p>

        {status === "error" && (
          <p className="text-small text-red-600 text-center" role="alert">
            Something went wrong. Please try again, or email info@mentislogic.com or call 202.519.7722.
          </p>
        )}
      </form>
    </div>
  );
}
