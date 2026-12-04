import type { Metadata } from "next";
import { Mail, Phone, CalendarDays } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "A 30-minute diagnostic to identify your biggest operational constraint and determine whether there is a fit. No obligation. No deck.",
  alternates: { canonical: "/contact" },
};

const CALENDLY_URL = "https://calendly.com/fernando-mentislogic/30min";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32">
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-h1 font-heading mb-8 animate-fade-up">Book a Discovery Call</h1>
          <p className="text-body text-gray-700 max-w-3xl mx-auto">
            A 30-minute call to identify your biggest operational constraint and determine whether there&apos;s a fit
            worth exploring. No obligation. No deck. Just a direct conversation.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-3">
              <ContactForm />
            </div>

            <div className="md:col-span-2 space-y-8">
              <div className="glass-white rounded-sm p-8">
                <h3 className="text-h4 font-heading mb-6">Prefer to pick a time?</h3>
                <p className="text-body text-gray-700 leading-relaxed mb-6">
                  Skip the form and book a 30-minute slot directly on the calendar.
                </p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <CalendarDays size={16} />
                  Open Calendar
                </a>
              </div>

              <div className="glass-white rounded-sm p-8">
                <h3 className="text-h4 font-heading mb-6">What to Expect</h3>
                <div className="space-y-6 text-body text-gray-700">
                  <p className="leading-relaxed">
                    The Discovery Call is a structured 30-minute diagnostic. We&apos;ll ask about your current
                    situation, identify your biggest constraint, and determine whether Mentis Logic is the right fit.
                  </p>
                  <p className="leading-relaxed">
                    If there&apos;s a fit, we&apos;ll outline what a scoped engagement would look like and follow up
                    with a written proposal within five business days.
                  </p>
                </div>
              </div>

              <div className="glass-white rounded-sm p-8">
                <h3 className="text-h4 font-heading mb-6">Direct Contact</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:info@mentislogic.com"
                    className="flex items-center gap-2 text-small text-gray-700 hover:text-black transition-colors"
                  >
                    <Mail size={16} className="flex-shrink-0" />
                    <span>info@mentislogic.com</span>
                  </a>
                  <a
                    href="tel:+12025197722"
                    className="flex items-center gap-2 text-small text-gray-700 hover:text-black transition-colors"
                  >
                    <Phone size={16} className="flex-shrink-0" />
                    <span>202.519.7722</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
