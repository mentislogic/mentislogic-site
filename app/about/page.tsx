import Link from 'next/link';
import { Target, Zap, Shield } from 'lucide-react';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { FounderSection } from '@/components/FounderSection';

const commitments = [
  {
    icon: Target,
    title: 'Strategy',
    body: 'A clear plan with defined outcomes, not a deck of recommendations left to you to implement.',
  },
  {
    icon: Zap,
    title: 'Execution',
    body: 'Embedded, accountable delivery by operators who have done it before, not junior analysts building frameworks.',
  },
  {
    icon: Shield,
    title: 'Results',
    body: 'Measurable outcomes agreed before work began: tracked, reported, and owned through to completion.',
  },
];

const reasons = [
  {
    title: 'Operators, Not Advisors',
    body: 'Our principals have built, scaled, and restructured professional services firms. They bring lived experience and proven frameworks, not theoretical models or junior delivery teams.',
  },
  {
    title: 'Structured Before We Start',
    body: 'Every engagement begins with a structured assessment and a written proposal: scope, timeline, deliverables, and costs agreed before any work begins.',
  },
  {
    title: 'Four Disciplines, One Engagement',
    body: 'From operations strategy to AI implementation, fractional leadership to executive development, all under one engagement, one relationship, one accountable partner.',
  },
  {
    title: 'Selective by Design',
    body: 'We take on a limited number of engagements at a time. That constraint is intentional. It ensures every client gets the attention the work demands.',
  },
];

export const metadata: Metadata = {
  title: 'About',
  description:
    'Mentis Logic was founded on a simple observation: professional services firms plateau because strategy and execution are disconnected.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <div className="min-h-screen pt-32">
      {/* Intro */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-h1 font-heading mb-12 text-center animate-fade-up">Strategy Without Limits</h1>
          <div className="glass-white rounded-sm p-12 md:p-16">
            <p className="text-h4 font-heading font-light mb-8 leading-relaxed">
              Mentis Logic was founded on a straightforward observation: professional services firms don't fail for
              lack of talent. They plateau because strategy and execution are disconnected.
            </p>
            <div className="space-y-6 text-body text-gray-700">
              <p className="leading-relaxed">
                Our principal advisors have built and scaled professional services firms from the inside. They've
                managed the tension between billable capacity and growth initiatives. They've implemented AI
                integrations under load, restructured operations without disruption, and developed leadership teams
                that carry culture forward as firms scale.
              </p>
              <p className="leading-relaxed">
                Every engagement is structured from the start, scope, timeline, deliverables, and accountability
                agreed before work begins. We don't bill hours. We don't send summary emails. We deliver on
                outcomes we've committed to together.
              </p>
              <p className="leading-relaxed">
                We are selective with our clients. We work with founders, principals, and boards who are serious
                about growth, honest about their constraints, and ready to act on what they learn.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FounderSection />

      {/* Commitment */}
      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-h2 font-heading mb-6">Our Commitment</h2>
            <p className="text-h4 font-heading font-light text-gray-600" style={{ letterSpacing: '0.08em' }}>
              STRATEGY. EXECUTION. RESULTS.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-16">
            {commitments.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <div className="inline-flex items-center justify-center w-24 h-24 mb-8 rounded-full bg-white shadow-lg">
                  <Icon size={40} className="text-black" />
                </div>
                <h3 className="text-h3 font-heading mb-6">{title}</h3>
                <div className="space-y-4 text-body text-gray-700">
                  <p className="leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="glass-charcoal rounded-sm p-12 md:p-16 text-white">
            <h2 className="text-h2 font-heading mb-8">Why Choose Mentis Logic</h2>
            <div className="grid md:grid-cols-2 gap-12 text-body">
              {reasons.map(({ title, body }) => (
                <div key={title}>
                  <h3 className="text-h4 font-heading mb-4">{title}</h3>
                  <p className="leading-relaxed opacity-90">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-h2 font-heading mb-8">Ready to Have a Direct Conversation?</h2>
          <p className="text-body text-gray-700 mb-12 max-w-3xl mx-auto">
            The first call is a diagnostic. We'll identify your biggest constraint and determine whether there's a
            fit worth pursuing. No obligation. No deck.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/contact" className="btn-secondary inline-block text-center">Book a Discovery Call</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
