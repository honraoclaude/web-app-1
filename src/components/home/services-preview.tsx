'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Phone, Calendar, BarChart3, Globe, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Phone,
    title: '24/7 AI Call & Chat',
    description: 'Never miss a customer inquiry. Your AI agent answers calls and live chats instantly, day or night.',
    highlight: true,
  },
  {
    icon: Calendar,
    title: 'Smart Booking Automation',
    description: 'Automate appointment scheduling, send reminders, and reduce no-shows — fully integrated with your calendar.',
    highlight: false,
  },
  {
    icon: BarChart3,
    title: 'Lead Capture & CRM',
    description: 'Capture, qualify, and follow up on every lead automatically. Never lose a prospect again.',
    highlight: false,
  },
  {
    icon: Globe,
    title: 'Multi-Channel Presence',
    description: 'Deploy across phone, web chat, WhatsApp, and SMS from a single dashboard.',
    highlight: false,
  },
]

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
}

export function ServicesPreview() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fade} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="text-center mb-16">
          <p className="overline mb-3">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything your business needs,{' '}
            <span className="text-gradient">automated</span>
          </h2>
          <p className="text-[15px] text-white/40 max-w-lg mx-auto leading-relaxed">
            One platform — four core AI capabilities — deployed and running within 48 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              {...fade}
              transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card rounded-2xl p-7 group cursor-default ${
                s.highlight ? 'border border-blue-500/30 bg-blue-500/5' : ''
              }`}
            >
              <div className="icon-box w-12 h-12 mb-5">
                <s.icon className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-bold text-[15px] text-white mb-2.5">{s.title}</h3>
              <p className="text-[13px] text-white/38 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...fade} transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="text-center mt-10">
          <Link href="/services" className="btn-ghost inline-flex">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
