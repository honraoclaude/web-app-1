import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { ChatbotWidget } from '@/components/chatbot/chatbot-widget'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Milestone Global IT Limited — AI Agents for Local Business',
    template: '%s | Milestone Global IT',
  },
  description:
    'Milestone Global IT Limited helps local businesses grow faster with intelligent AI agents that handle calls, bookings, and customer service 24/7.',
  keywords: ['AI agents', 'local business', 'automation', 'chatbot', 'Milestone Global IT'],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Milestone Global IT Limited',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  )
}
