'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Settings, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Discovery Call',
    description: 'We spend 30 minutes understanding your business, your customers, and your biggest operational challenges.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'We Build & Train Your Agent',
    description: 'Our team configures and trains your custom AI agent on your products, pricing, FAQs, and workflows.',
  },
  {
    icon: TrendingUp,
    step: '03',
    title: 'Go Live & Grow',
    description: 'Your agent goes live in 48 hours. Monitor results from your dashboard and watch revenue climb.',
  },
]

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
}

export function HowItWorks() {
  return (
    <section className="py-28 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fade} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="text-center mb-16">
          <p className="overline mb-3">Simple Process</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Live in{' '}
            <span className="text-gradient">48 hours</span>
          </h2>
          <p className="text-[15px] text-white/40 max-w-md mx-auto leading-relaxed">
            No engineers needed on your end. We handle everything from setup to ongoing optimisation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 relative">
          <div className="hidden md:block absolute top-[52px] left-[calc(33%-40px)] right-[calc(33%-40px)] h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              {...fade}
              transition={{ duration: 0.4, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-8 group cursor-default"
            >
              <div className="flex items-start justify-between mb-7">
                <div className="icon-box w-12 h-12">
                  <s.icon className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-[54px] font-bold text-white/[0.03] leading-none select-none">{s.step}</span>
              </div>
              <h3 className="font-bold text-[17px] text-white mb-3">{s.title}</h3>
              <p className="text-[13.5px] text-white/40 leading-[1.7]">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
