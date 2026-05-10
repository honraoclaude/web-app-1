'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Owner, Mitchell\'s Dental Practice',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format',
    quote: 'Since deploying our AI agent, appointment no-shows dropped by 87% and we capture 40% more new patient enquiries. Milestone Global IT transformed our practice.',
    rating: 5,
  },
  {
    name: 'David Okafor',
    role: 'Director, Prestige Auto Care',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
    quote: 'We went from missing half our overnight calls to zero. The AI handles service bookings perfectly and the team at Milestone is incredibly responsive.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Manager, Glow Beauty Studio',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&auto=format',
    quote: 'The chatbot on our website books appointments while I sleep. Revenue is up 3× in four months. I honestly can\'t imagine running the salon without it now.',
    rating: 5,
  },
]

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
}

export function Testimonials() {
  return (
    <section className="py-28 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fade} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="text-center mb-16">
          <p className="overline mb-3">Client Stories</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Real businesses.{' '}
            <span className="text-gradient">Real results.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              {...fade}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-7 flex flex-col gap-5 cursor-default"
            >
              <Quote className="w-7 h-7 text-blue-500/40" />
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-blue-400 text-blue-400" />
                ))}
              </div>
              <p className="text-[13.5px] text-white/50 leading-[1.75] flex-1">{t.quote}</p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover ring-1 ring-blue-500/20 grayscale" />
                <div>
                  <div className="text-[13px] font-semibold text-white/80">{t.name}</div>
                  <div className="text-[11px] text-white/30 mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
