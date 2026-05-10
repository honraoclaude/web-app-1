'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'

const services = [
  'AI Call & Chat Agent',
  'Booking Automation',
  'Lead Capture & Nurture',
  'Analytics Dashboard',
  'Multiple Services',
  'Not sure yet',
]

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send')
      setStatus('success')
    } catch (err: any) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center gap-5"
      >
        <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="text-xl font-bold text-white">Message sent!</h3>
        <p className="text-[14px] text-white/45 max-w-xs leading-relaxed">
          Thank you for reaching out. Our team will reply to <strong className="text-white/70">{form.email}</strong> within 2 business hours.
        </p>
        <button className="btn-ghost mt-2" onClick={() => { setStatus('idle'); setForm({ name: '', email: '', company: '', phone: '', service: '', message: '' }) }}>
          Send Another
        </button>
      </motion.div>
    )
  }

  return (
    <div className="glass-card rounded-2xl p-8">
      <h2 className="text-xl font-bold text-white mb-2">Send us a message</h2>
      <p className="text-[13px] text-white/38 mb-7">We&apos;ll get back to you within 2 business hours.</p>

      <form onSubmit={submit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Full Name *</label>
            <input className="field" placeholder="Jane Smith" value={form.name} onChange={(e) => set('name', e.target.value)} required />
          </div>
          <div>
            <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Email *</label>
            <input type="email" className="field" placeholder="jane@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} required />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Company</label>
            <input className="field" placeholder="Your Business Name" value={form.company} onChange={(e) => set('company', e.target.value)} />
          </div>
          <div>
            <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Phone</label>
            <input type="tel" className="field" placeholder="+44 000 000 0000" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Service Interested In</label>
          <select className="field" value={form.service} onChange={(e) => set('service', e.target.value)}>
            <option value="" disabled>Select a service…</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[11.5px] font-medium text-white/40 uppercase tracking-wide block mb-1.5">Message *</label>
          <textarea
            className="field resize-none"
            rows={5}
            placeholder="Tell us about your business and what you're looking to achieve…"
            value={form.message}
            onChange={(e) => set('message', e.target.value)}
            required
          />
        </div>

        {status === 'error' && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[13px]">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {errorMsg}
          </div>
        )}

        <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center">
          {status === 'loading' ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
          ) : (
            <><Send className="w-4 h-4" /> Send Message</>
          )}
        </button>

        <p className="text-[11px] text-white/22 text-center">
          By submitting this form you agree to our Privacy Policy. We never share your data.
        </p>
      </form>
    </div>
  )
}
