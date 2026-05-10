import Link from 'next/link'
import { Cpu, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  Company:  [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' }],
  Services: [{ label: 'AI Chat Agents', href: '/services#chat' }, { label: 'Smart Booking', href: '/services#booking' }, { label: 'Lead Automation', href: '/services#leads' }, { label: 'Analytics', href: '/services#analytics' }],
  Legal:    [{ label: 'Privacy Policy', href: '#' }, { label: 'Terms of Service', href: '#' }, { label: 'Cookie Policy', href: '#' }],
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-16 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 cursor-pointer group w-fit">
              <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[14px] font-bold text-white tracking-tight">Milestone Global</span>
                <span className="text-[9px] font-medium text-blue-400 tracking-widest uppercase">IT Limited</span>
              </div>
            </Link>
            <p className="text-[13px] text-white/38 leading-relaxed max-w-xs mb-6">
              Empowering local businesses with intelligent AI agents that work 24/7 to capture
              leads, automate bookings, and delight customers.
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                { icon: Mail,    text: 'hello@milestoneglobalit.com' },
                { icon: Phone,   text: '+44 20 0000 0000' },
                { icon: MapPin,  text: 'London, United Kingdom' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-[12.5px] text-white/35">
                  <Icon className="w-3.5 h-3.5 text-blue-400/70 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-[11px] font-semibold text-white/50 uppercase tracking-widest mb-4">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[13px] text-white/30 hover:text-white/70 transition-colors duration-150 cursor-pointer">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/20">
            © {new Date().getFullYear()} Milestone Global IT Limited. All rights reserved.
          </p>
          <p className="text-[12px] text-white/20">
            Registered in England & Wales
          </p>
        </div>
      </div>
    </footer>
  )
}
