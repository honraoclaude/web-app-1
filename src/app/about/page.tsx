import type { Metadata } from 'next'
import { CTABanner } from '@/components/home/cta-banner'
import { Users, Target, Award, Globe } from 'lucide-react'

export const metadata: Metadata = { title: 'About Us' }

const values = [
  { icon: Target,  title: 'Local Focus',       body: 'We exist solely to help local businesses compete at scale. Every feature we build solves a real local business problem.' },
  { icon: Users,   title: 'People First',       body: 'AI should enhance human relationships, not replace them. Our agents free your team to focus on what matters most: your customers.' },
  { icon: Award,   title: 'Quality Obsessed',   body: 'We don\'t cut corners. Every agent we deploy is rigorously tested and continuously improved.' },
  { icon: Globe,   title: 'UK-Based & Trusted', body: 'Proudly headquartered in London with a team that understands the UK business landscape inside-out.' },
]

const team = [
  { name: 'James Harrington', role: 'CEO & Co-Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&auto=format' },
  { name: 'Aisha Patel',      role: 'CTO & Co-Founder', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format' },
  { name: 'Marcus Chen',      role: 'Head of AI',        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format' },
  { name: 'Sophie Williams',  role: 'Client Success',    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_-5%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="overline mb-4">About Us</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            We believe every local business deserves{' '}
            <span className="text-gradient">world-class AI</span>
          </h1>
          <p className="text-[15px] text-white/45 max-w-2xl mx-auto leading-relaxed">
            Milestone Global IT Limited was founded in London with a single mission: to make powerful AI automation
            accessible to the local businesses that power our communities — not just the enterprise giants.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="overline mb-3">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Born from frustration. Built with purpose.
            </h2>
            <div className="space-y-4 text-[14.5px] text-white/45 leading-relaxed">
              <p>
                Our founders watched local businesses — salons, restaurants, plumbers, clinics — struggle to keep
                up with customer demand while being unable to afford the technology that large corporations take
                for granted.
              </p>
              <p>
                In 2023, we set out to change that. We built Milestone Global IT to bridge that gap: delivering
                enterprise-grade AI agents at a price point any local business can justify, with zero technical
                overhead on the client side.
              </p>
              <p>
                Today, we work with hundreds of businesses across the UK, helping them capture more leads,
                automate routine operations, and ultimately — make more money while working less.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '2023',  label: 'Founded' },
              { value: '500+',  label: 'Clients Served' },
              { value: '98%',   label: 'Retention Rate' },
              { value: '£12M+', label: 'Revenue Generated for Clients' },
            ].map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-6 text-center cursor-default">
                <div className="text-3xl font-bold text-gradient mb-1">{s.value}</div>
                <div className="text-[12px] text-white/35">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="overline mb-3">What Drives Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our core values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v) => (
              <div key={v.title} className="glass-card rounded-2xl p-7 group cursor-default">
                <div className="icon-box w-11 h-11 mb-5">
                  <v.icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="font-bold text-[15px] text-white mb-2">{v.title}</h3>
                <p className="text-[12.5px] text-white/38 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="overline mb-3">The Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              The people behind <span className="text-gradient">Milestone</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((m) => (
              <div key={m.name} className="glass-card rounded-2xl overflow-hidden group cursor-default">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.name} className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <div className="p-5">
                  <div className="font-semibold text-[14px] text-white">{m.name}</div>
                  <div className="text-[12px] text-blue-400/80 mt-0.5">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
