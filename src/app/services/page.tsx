import type { Metadata } from 'next'
import { CTABanner } from '@/components/home/cta-banner'
import { Phone, Calendar, BarChart3, Globe, MessageSquare, Shield, Zap, Users } from 'lucide-react'

export const metadata: Metadata = { title: 'Services' }

const services = [
  {
    id: 'chat',
    icon: Phone,
    title: '24/7 AI Call & Chat Agent',
    tagline: 'Never miss a customer — ever.',
    description: 'Your AI agent answers every phone call and web chat instantly, 24 hours a day. It understands natural language, handles FAQs, takes messages, and escalates urgent issues to your team.',
    features: ['Instant response to calls & chats', 'Natural language understanding', 'Seamless human handover', 'Call recording & transcripts', 'Multi-language support (50+ languages)'],
    industries: ['Restaurants', 'Dental & Medical', 'Legal Services', 'Home Services'],
  },
  {
    id: 'booking',
    icon: Calendar,
    title: 'Intelligent Booking Automation',
    tagline: 'Fill your calendar on autopilot.',
    description: 'Customers book, reschedule, and cancel appointments without calling you. Your agent syncs with Google Calendar, Calendly, and most CRM systems, sending automatic reminders to reduce no-shows.',
    features: ['Real-time availability sync', 'Automated SMS/email reminders', 'Rescheduling & cancellations', 'Waitlist management', 'Deposit collection integration'],
    industries: ['Salons & Spas', 'Healthcare', 'Fitness Studios', 'Consultancies'],
  },
  {
    id: 'leads',
    icon: BarChart3,
    title: 'Lead Capture & Nurture',
    tagline: 'Turn website visitors into paying customers.',
    description: 'Your AI agent qualifies leads, collects contact details, and automatically follows up via email and SMS — moving prospects through your pipeline while you focus on delivery.',
    features: ['Intelligent lead qualification', 'Automated follow-up sequences', 'CRM integration (HubSpot, Salesforce)', 'Lead scoring & prioritisation', 'Conversion analytics'],
    industries: ['Estate Agents', 'Mortgage Brokers', 'B2B Services', 'Retail'],
  },
  {
    id: 'analytics',
    icon: Globe,
    title: 'Unified Analytics Dashboard',
    tagline: 'See everything. Decide faster.',
    description: 'A real-time dashboard shows every customer interaction, lead captured, booking made, and revenue generated. Export reports, set targets, and track your AI agent\'s ROI at a glance.',
    features: ['Live conversation monitoring', 'Revenue attribution', 'Customer satisfaction scores', 'Weekly performance reports', 'Goal tracking & alerts'],
    industries: ['All Industries'],
  },
]

const addons = [
  { icon: MessageSquare, title: 'WhatsApp & SMS Integration', desc: 'Extend your agent to WhatsApp Business and SMS channels.' },
  { icon: Shield,        title: 'GDPR Compliance Package',   desc: 'Full compliance documentation and consent management.' },
  { icon: Zap,           title: 'Priority Onboarding',       desc: 'Dedicated setup support for enterprise clients.' },
  { icon: Users,         title: 'Staff Training Sessions',   desc: 'Live training for your team on monitoring and escalation.' },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_-5%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="overline mb-4">Our Services</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AI solutions built for{' '}
            <span className="text-gradient">your industry</span>
          </h1>
          <p className="text-[15px] text-white/45 max-w-xl mx-auto leading-relaxed">
            Every service is custom-configured for your business. No generic software — your agent
            knows your products, prices, and policies.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {services.map((s, i) => (
            <div key={s.id} id={s.id} className="glass-card rounded-2xl p-8 md:p-10 group cursor-default">
              <div className="grid lg:grid-cols-2 gap-10 items-start">
                <div>
                  <div className="icon-box w-12 h-12 mb-5">
                    <s.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-[11px] font-semibold text-blue-400 uppercase tracking-widest mb-2">{s.tagline}</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{s.title}</h2>
                  <p className="text-[14px] text-white/42 leading-relaxed mb-6">{s.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.industries.map((ind) => (
                      <span key={ind} className="text-[11px] px-2.5 py-1 rounded-full border border-blue-500/20 text-blue-400/70 bg-blue-500/8">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-4">What&apos;s Included</h4>
                  <ul className="space-y-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[13.5px] text-white/55">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="overline mb-3">Optional Add-ons</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Enhance your package</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addons.map((a) => (
              <div key={a.title} className="glass-card rounded-2xl p-6 group cursor-default">
                <div className="icon-box w-10 h-10 mb-4">
                  <a.icon className="w-4.5 h-4.5 text-blue-400" style={{ width: 18, height: 18 }} />
                </div>
                <h3 className="font-semibold text-[14px] text-white mb-2">{a.title}</h3>
                <p className="text-[12.5px] text-white/35 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
