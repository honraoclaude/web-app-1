'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Cpu } from 'lucide-react'

export function CTABanner() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center border border-blue-500/20 animate-pulse-border"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%)',
            backgroundColor: 'rgba(59,130,246,0.04)',
          }}
        >
          {/* Orbs */}
          <div className="absolute top-0 left-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float pointer-events-none" />
          <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '2s' }} />

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-blue-500/25 mb-7 animate-float" style={{ background: 'rgba(59,130,246,0.1)' }}>
              <Cpu className="w-7 h-7 text-blue-400" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.1]">
              Ready to put AI to{' '}
              <span className="text-gradient">work for your business?</span>
            </h2>
            <p className="text-[15px] text-white/40 max-w-lg mx-auto mb-10 leading-relaxed">
              Book a free 30-minute discovery call. We'll show you exactly how an AI agent can
              transform your operations — no commitment required.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Free Discovery Call
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services" className="btn-ghost">
                Explore Services
              </Link>
            </div>

            <p className="mt-7 text-[11.5px] text-white/22 tracking-wide">
              No setup fees during launch · Cancel anytime · UK-based team
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
