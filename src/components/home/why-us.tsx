'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const points = [
  { title: 'Built for Local Business', body: "We don't sell generic software. Every agent is custom-configured for your industry, customers, and goals." },
  { title: 'No Technical Overhead', body: 'Our team manages setup, training, and ongoing optimisation. You run your business, we run the AI.' },
  { title: 'Transparent Reporting', body: 'A real-time dashboard shows every lead captured, booking made, and conversation handled.' },
  { title: 'GDPR & Security First', body: 'All data is encrypted, hosted in the UK, and fully compliant with GDPR regulations.' },
  { title: 'Human Escalation Built In', body: 'When a conversation needs a human touch, your agent seamlessly transfers — no dropped conversations.' },
  { title: 'Continuous Improvement', body: 'Your AI agent learns from every interaction and gets smarter over time — automatically.' },
]

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
}

export function WhyUs() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div {...fade} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
            <p className="overline mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              We're not just software.{' '}
              <span className="text-gradient">We're your AI partner.</span>
            </h2>
            <p className="text-[15px] text-white/40 leading-relaxed mb-8">
              Most AI tools are built for tech companies. Milestone Global IT is different — we specialise
              exclusively in helping local businesses compete at scale, without needing a tech team.
            </p>
            <div className="glass-card rounded-2xl p-6 animate-pulse-border">
              <div className="text-4xl font-bold text-gradient mb-2">£0</div>
              <p className="text-[13px] text-white/40">Setup cost during our launch promotion. You only pay when you see results.</p>
            </div>
          </motion.div>

          {/* Right: checklist */}
          <div className="grid sm:grid-cols-2 gap-4">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                {...fade}
                transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-xl p-5 group cursor-default"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-400 mb-3 flex-shrink-0" />
                <h4 className="font-semibold text-[14px] text-white mb-1.5">{p.title}</h4>
                <p className="text-[12.5px] text-white/35 leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
