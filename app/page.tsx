import Link from 'next/link';
import { Settings, Cpu, Users, TrendingUp, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import BackgroundVideo from '@/components/BackgroundVideo';
import { CTA_VIDEO, FooterContent } from '@/components/Footer';
import { LeadMagnetForm } from '@/components/LeadMagnetForm';

const HERO_POSTER = '/media/hero-poster.jpg';

const challenges = [
  {
    title: 'Processes are running you.',
    body: "Your operations were built to handle where you were, not where you're going.",
  },
  {
    title: 'Your team is at capacity.',
    body: 'Every new initiative pulls your best people away from the work that pays the bills.',
  },
  {
    title: 'AI is no longer optional.',
    body: "Your competitors are integrating it. The question isn't whether to adapt; it's whether you have the internal expertise to do it right.",
  },
];

const disciplines = [
  {
    icon: Settings,
    title: 'Operations Strategy',
    body: "Build the infrastructure your growth requires. We assess your current operations, identify what's holding you back, and design scalable systems built for where you're going.",
    tags: 'Assessment · Systems design · Scalable workflows · Virtual staffing',
  },
  {
    icon: Cpu,
    title: 'AI Implementation',
    body: 'Integrate AI without disrupting what works. From readiness assessment to full deployment, we identify the right tools and train your staff, so AI becomes a multiplier, not a distraction.',
    tags: 'Readiness assessment · Tool selection · Staff training',
  },
  {
    icon: Users,
    title: 'Fractional C-Suite',
    body: 'Executive leadership without the executive overhead. Engage a Fractional CEO, COO, or CAIO: embedded strategic leadership with a clear plan, timelines, and accountable execution.',
    tags: 'Fractional CEO · COO · CAIO · Embedded execution',
  },
  {
    icon: TrendingUp,
    title: 'Executive Development',
    body: "Lead the business. Don't just run it. We work with founders, principals, and directors to sharpen decision-making, build leadership frameworks, and develop the culture that retains your best people.",
    tags: 'Leadership frameworks · Decision-making · Culture design',
  },
];

const results = [
  {
    stat: '2x+',
    statStyle: { fontSize: 'clamp(4rem, 10vw, 7rem)', lineHeight: 1 },
    body: 'A professional services firm more than doubled their monthly client volume in under 12 months through operational restructuring and intake strategy.',
  },
  {
    stat: '3x',
    statStyle: { fontSize: 'clamp(4rem, 10vw, 7rem)', lineHeight: 1 },
    body: 'A client engagement delivered a 3x increase in paid consultations and seven figures in new revenue within the first year.',
  },
  {
    stat: 'Retained',
    statStyle: { fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 },
    body: 'Hiring strategies and staff retention frameworks deployed across multiple engagements, reducing turnover and building teams that scale.',
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-black">
          <BackgroundVideo
            src="/media/hero.mp4"
            mobileSrc="/media/hero-mobile.mp4"
            poster={HERO_POSTER}
            className="w-full h-full object-cover grayscale"
            style={{ objectPosition: '50% 60%' }}
          />
          <div className="absolute inset-0 bg-black/50 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-white pointer-events-none" />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12 pt-32 sm:pt-36 pb-28 text-center">
          <div className="animate-fade-up">
            <h1
              className="font-heading text-white font-light leading-tight mb-10 w-full"
              style={{ letterSpacing: '0.04em' }}
            >
              <span className="block" style={{ fontSize: 'clamp(2.6rem, 7.5vw, 7.5rem)' }}>
                STRATEGY. RESULTS.
              </span>
              <span className="block" style={{ fontSize: 'clamp(2.6rem, 7.5vw, 7.5rem)' }}>
                EXECUTION.
              </span>
            </h1>
            <p
              className="font-body text-white/80 font-light mb-14 max-w-2xl mx-auto"
              style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', lineHeight: 1.7 }}
            >
              Most firms don't stall because of a lack of talent; they stall because strategy and execution are
              living in different rooms. Mentis Logic puts a Chief Strategist in yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/contact" className="font-body font-medium text-sm tracking-widest uppercase text-white border-2 border-white px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white hover:text-black inline-block text-center">Book a Discovery Call</Link>
              <Link href="/services" className="font-body font-medium text-sm tracking-widest uppercase text-white border-2 border-white px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white hover:text-black inline-block text-center">See How We Work</Link>
            </div>
            <Link
              href="/about#founder"
              className="inline-block mt-10 font-body text-sm tracking-widest uppercase text-white/80 underline underline-offset-8 decoration-white/40 hover:text-white hover:decoration-white transition-colors"
            >
              Meet the Founder →
            </Link>
          </div>
        </div>
      </section>

      {/* The gap */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h3 font-heading mb-8">
            You know what needs to change. The gap is the plan to change it.
          </h2>
          <p className="text-body text-gray-700 leading-relaxed">
            Your market is moving. AI is reshaping how firms operate. Your staff is stretched across billable work
            and internal initiatives that demand capabilities you haven't built yet. You don't need another meeting
            about the problem. You need a strategy, with a timeline, deliverables, and someone accountable for
            seeing it through.
          </p>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {challenges.map(({ title, body }) => (
              <div key={title} className="glass-white hover-lift rounded-sm p-10">
                <h3 className="text-h3 font-heading mb-4">{title}</h3>
                <p className="text-body text-gray-700">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-h2 font-heading mb-4 text-center">Four disciplines. One strategic mind.</h2>
          <p className="text-body text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Everything you need to build a firm that scales: structured, scoped, and accountable from day one.
          </p>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {disciplines.map(({ icon: Icon, title, body, tags }) => (
              <Link key={title} href="/services" className="group">
                <div className="glass-white hover-lift rounded-sm p-12 h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 border border-gray-100 mr-4 flex-shrink-0">
                      <Icon size={22} className="text-black" />
                    </div>
                    <ChevronRight
                      size={28}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 mt-3"
                    />
                  </div>
                  <h3 className="text-h3 font-heading mb-4">{title}</h3>
                  <p className="text-body text-gray-700 mb-6">{body}</p>
                  <div className="text-small text-gray-500 uppercase tracking-wider">{tags}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="glass-white rounded-sm p-12 md:p-16">
            <h2 className="text-h2 font-heading mb-8">A different kind of engagement.</h2>
            <p className="text-body text-gray-700 leading-relaxed">
              Most consultants charge a retainer, show up once a week, and send you a summary email. At Mentis
              Logic, every engagement starts with a structured assessment and ends with a proposal, scope,
              timeline, and deliverables defined before work begins. That alignment produces better conversations,
              more substantive work, and results you can measure.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-32 px-6 lg:px-12 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16 text-center">
            {results.map(({ stat, statStyle, body }) => (
              <div key={stat}>
                <p className="font-heading font-light text-white mb-6" style={statStyle}>
                  {stat}
                </p>
                <p className="text-body opacity-75 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scale-Ready Assessment */}
      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-heading mb-6">
            Find out if your firm is built to grow, or just built to run.
          </h2>
          <p className="text-body text-gray-700 mb-12 max-w-3xl mx-auto">
            The Scale-Ready Assessment is a focused diagnostic: 10 questions covering market adaptation, AI
            readiness, operational capacity, and staff infrastructure. It takes five minutes. Most founders find it
            clarifying in ways a two-hour strategy session doesn't.
          </p>
          <LeadMagnetForm />
        </div>
      </section>

      {/* Final CTA + footer over shared video background */}
      <div className="relative bg-black text-white overflow-hidden">
        <BackgroundVideo
          src={CTA_VIDEO}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative">
          <section className="py-32 px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-h2 font-heading mb-6">The first conversation is a diagnostic, not a pitch.</h2>
              <p className="text-body mb-12 opacity-90">
                Book a 30-minute Discovery Call. We'll identify your biggest operational constraint and determine
                whether there's a fit worth exploring. No obligation. No deck. Just a direct conversation.
              </p>
              <Link href="/contact" className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center">Book a Discovery Call</Link>
            </div>
          </section>
          <footer className="text-white">
            <FooterContent />
          </footer>
        </div>
      </div>
    </div>
  );
}
