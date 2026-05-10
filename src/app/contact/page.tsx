import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/contact-form'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = { title: 'Contact Us' }

const info = [
  { icon: Mail,  label: 'Email',    value: 'hello@milestoneglobalit.com' },
  { icon: Phone, label: 'Phone',    value: '+44 20 0000 0000' },
  { icon: MapPin,label: 'Address',  value: 'London, United Kingdom' },
  { icon: Clock, label: 'Response', value: 'Within 2 business hours' },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_-5%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="overline mb-4">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-5">
            Let&apos;s talk about your{' '}
            <span className="text-gradient">AI transformation</span>
          </h1>
          <p className="text-[15px] text-white/45 leading-relaxed">
            Book a free 30-minute discovery call, or send us a message and we&apos;ll get back
            to you within 2 hours during business hours.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 pb-28 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="icon-box w-9 h-9">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-[11px] font-semibold text-white/35 uppercase tracking-widest">{label}</span>
                </div>
                <p className="text-[14px] text-white/70 font-medium ml-[3.25rem]">{value}</p>
              </div>
            ))}

            {/* Note */}
            <div className="glass-card rounded-2xl p-6 mt-2 border border-blue-500/15">
              <p className="text-[13px] text-white/40 leading-relaxed">
                💬 <strong className="text-white/60">Prefer to chat right now?</strong> Click the chat
                bubble in the bottom-right corner and our AI assistant will collect your details and
                get you connected with the right person.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
