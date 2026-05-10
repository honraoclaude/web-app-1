'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, PlayCircle, Zap, Shield, Clock } from 'lucide-react'

const trust = [
  { icon: Zap,    label: 'Deploy in 48h' },
  { icon: Shield, label: 'GDPR Compliant' },
  { icon: Clock,  label: '24/7 Operation' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 px-6">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(59,130,246,0.12),transparent)]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_50%,transparent_50%,rgba(5,5,8,0.7)_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mx-auto text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-[11.5px] font-semibold text-blue-300 tracking-wide">
              Now serving local businesses across the UK
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.06] mb-6"
          >
            <span className="text-white">AI Agents That</span>
            <br />
            <span className="text-gradient">Grow Your Business</span>
            <br />
            <span className="text-white">While You Sleep</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] md:text-base text-white/45 max-w-xl mx-auto leading-[1.75] mb-10"
          >
            Milestone Global IT builds intelligent AI agents tailored to your business — handling
            customer calls, bookings, and follow-ups automatically. No tech skills required.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.36 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
          >
            <Link href="/contact" className="btn-primary">
              Get Your Free Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="btn-ghost">
              <PlayCircle className="w-4 h-4" />
              See How It Works
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="flex items-center justify-center gap-6 flex-wrap"
          >
            {trust.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-[12.5px] text-white/30">
                <Icon className="w-3.5 h-3.5 text-blue-400/70" />
                {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '500+',  label: 'Businesses Served' },
            { value: '98%',   label: 'Customer Satisfaction' },
            { value: '24/7',  label: 'Agent Uptime' },
            { value: '3×',    label: 'Average Revenue Lift' },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-5 text-center cursor-default">
              <div className="text-3xl font-bold text-gradient mb-1">{s.value}</div>
              <div className="text-[12px] text-white/35">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none" />
    </section>
  )
}
