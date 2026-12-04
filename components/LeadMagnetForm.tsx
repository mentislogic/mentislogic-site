"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full px-6 py-4 rounded-sm border border-gray-300 focus:outline-none focus:border-black transition-colors text-body";

export function LeadMagnetForm() {
  const [form, setForm] = useState({ firstName: "", email: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="glass-white rounded-sm p-12 max-w-xl mx-auto" role="status">
        <h3 className="text-h3 font-heading mb-4">You&apos;re on the list.</h3>
        <p className="text-body text-gray-700">
          The Scale-Ready Assessment is on its way to your inbox. If it does not arrive in a few minutes, check
          your spam folder.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
      <input
        type="text"
        name="firstName"
        autoComplete="given-name"
        placeholder="First name"
        aria-label="First name"
        value={form.firstName}
        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        required
        className={inputClass}
      />
      <input
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Email address"
        aria-label="Email address"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
        className={inputClass}
      />
      <button type="submit" disabled={status === "submitting"} className="btn-secondary w-full disabled:opacity-60">
        {status === "submitting" ? "Sending..." : "Get the Free Assessment"}
      </button>
      {status === "error" && (
        <p className="text-small text-red-600" role="alert">
          Something went wrong. If you already requested the assessment with this email, check your inbox and spam
          folder. Otherwise try again, or email info@mentislogic.com.
        </p>
      )}
      <p className="text-caption text-gray-500">
        Delivered to your inbox. No pitch. You may also receive occasional insights from Mentis Logic, and you can unsubscribe at any time.
      </p>
    </form>
  );
}
