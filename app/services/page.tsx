import Link from 'next/link';
import { Settings, Cpu, Users, TrendingUp, LucideIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Footer } from '@/components/Footer';


interface Service {
  icon: LucideIcon;
  title: string;
  body: string;
  listTitle: string;
  items: string[];
  /** dark = bg-gray-50 section with card first on desktop */
  flipped?: boolean;
  grayBg?: boolean;
}

const services: Service[] = [
  {
    icon: Settings,
    title: 'Operations Strategy',
    body: "Build the infrastructure your growth requires. We assess your current operations, identify what's holding you back, and design scalable systems, processes, workflows, and automations, built for where you're going, not where you've been.",
    listTitle: 'Focus areas:',
    items: [
      'Operational assessment and gap analysis',
      'Process design and reengineering',
      'Workflow automation strategy',
      'Scalable systems architecture',
      'Intake and client delivery infrastructure',
      'Virtual staffing: positioning, recruiting, and training',
    ],
  },
  {
    icon: Cpu,
    title: 'AI Implementation',
    body: 'Integrate AI without disrupting what works. From readiness assessment to full deployment, we identify the right tools, build the right integrations, and train your staff, so AI becomes a multiplier, not a distraction.',
    listTitle: 'Focus areas:',
    items: [
      'AI readiness assessment',
      'Tool identification and selection',
      'Integration design and deployment',
      'Staff training and change management',
      'Performance monitoring and iteration',
    ],
    flipped: true,
    grayBg: true,
  },
  {
    icon: Users,
    title: 'Fractional C-Suite',
    body: 'Executive leadership without the executive overhead. Engage a Fractional CEO, COO, or CAIO on your terms. You get embedded strategic leadership, a clear plan with timelines and deliverables, and accountable execution, not a weekly check-in and a status report.',
    listTitle: 'Available roles:',
    items: [
      'Fractional CEO',
      'Fractional COO',
      'Fractional CAIO (Chief AI Officer)',
      'Interim strategic leadership',
      'Operating partner for investor-backed firms',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Executive Development',
    body: "Lead the business. Don't just run it. We work directly with founders, principals, and directors to sharpen decision-making, build leadership frameworks, and develop the organisational culture that retains your best people and attracts better ones.",
    listTitle: 'Focus areas:',
    items: [
      'Strategic decision-making frameworks',
      'Leadership identity and communication',
      'Organisational culture design',
      'Talent retention strategies',
      'Executive performance and accountability systems',
    ],
    flipped: true,
    grayBg: true,
  },
];

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Operations strategy, AI implementation, fractional C-suite leadership, and executive development. Scoped, structured, and accountable from assessment to outcome.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-black">
          <Image
            src="/media/services-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30 grayscale"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-h1 font-heading text-white mb-8 animate-fade-up tracking-tight">
            Four Disciplines.
            <br />
            One Strategic Mind.
          </h1>
          <p className="text-h3 font-heading font-light text-white/90 mb-16 max-w-4xl mx-auto">
            Every Mentis Logic engagement is scoped, structured, and accountable, from assessment to outcome.
          </p>
          <Link href="/contact" className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center">Book a Discovery Call</Link>
        </div>
      </section>

      {/* Service sections */}
      {services.map(({ icon: Icon, title, body, listTitle, items, flipped, grayBg }) => (
        <section key={title} className={`py-32 px-6 lg:px-12 ${grayBg ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className={flipped ? 'order-2 md:order-1 glass-white rounded-sm p-10' : ''}>
                {flipped ? (
                  <FocusList listTitle={listTitle} items={items} />
                ) : (
                  <ServiceIntro Icon={Icon} title={title} body={body} />
                )}
              </div>
              <div className={flipped ? 'order-1 md:order-2' : 'glass-white rounded-sm p-10'}>
                {flipped ? (
                  <ServiceIntro Icon={Icon} title={title} body={body} />
                ) : (
                  <FocusList listTitle={listTitle} items={items} />
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

            {/* Any stage, KPI driven, multi-department */}
      <section className="py-32 px-6 lg:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-h2 font-heading mb-4 text-center">Built for how firms actually grow.</h2>
          <p className="text-body text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            One operating approach, applied at the stage and scale you are at today.
          </p>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { title: 'Any Stage', body: 'From a first set of systems to scaling past owner dependence. We meet your firm where it is and build for the next stage.' },
              { title: 'KPI-Driven', body: 'Every engagement installs measurable KPIs and a reporting cadence, so progress is visible and accountability is clear.' },
              { title: 'Multi-Department', body: 'Operations, intake, finance, marketing, and people aligned under one plan, so departments pull in the same direction.' },
            ].map(({ title, body }) => (
              <div key={title} className="glass-white hover-lift rounded-sm p-10">
                <h3 className="text-h3 font-heading mb-4">{title}</h3>
                <p className="text-body text-gray-700">{body}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-12">
            <Link href="/virtual-staffing" className="font-body text-sm uppercase tracking-widest underline underline-offset-8 hover:opacity-60 transition-opacity">
              Explore Virtual Staffing →
            </Link>
          </p>
        </div>
      </section>

      {/* How engagements begin */}
      <section className="py-32 px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="glass-white rounded-sm p-12 md:p-16">
            <h2 className="text-h2 font-heading mb-8">How Every Engagement Begins</h2>
            <p className="text-body text-gray-700 leading-relaxed">
              Every Mentis Logic engagement starts with a structured assessment and ends with a proposal, scope,
              timeline, and deliverables defined before work begins. That alignment produces better conversations,
              more substantive work, and results you can measure. We don't bill hours. We deliver outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 lg:px-12 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-h2 font-heading mb-8">Ready to Begin?</h2>
          <p className="text-body mb-12 opacity-90">
            Book a Discovery Call and we'll identify your biggest operational constraint and determine whether
            there's a fit worth exploring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact" className="btn-secondary !text-white !border-2 !border-white hover:!bg-white hover:!text-black inline-block text-center">Book a Discovery Call</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ServiceIntro({ Icon, title, body }: { Icon: LucideIcon; title: string; body: string }) {
  return (
    <>
      <div className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-full bg-gray-50 border border-gray-100">
        <Icon size={32} className="text-black" />
      </div>
      <h2 className="text-h2 font-heading mb-6">{title}</h2>
      <p className="text-body text-gray-700 leading-relaxed">{body}</p>
    </>
  );
}

function FocusList({ listTitle, items }: { listTitle: string; items: string[] }) {
  return (
    <>
      <h3 className="text-h4 font-heading mb-6">{listTitle}</h3>
      <ul className="space-y-4 text-body text-gray-700">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </>
  );
}
