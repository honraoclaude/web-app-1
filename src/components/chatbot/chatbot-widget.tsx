'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Cpu } from 'lucide-react'
import type { ChatMessage } from '@/lib/types'

// Which field each step collects
const FIELD_MAP: Record<number, string> = {
  1: 'name',
  2: 'email',
  3: 'businessType',
  4: 'challenge',
  5: 'contactTime',
  6: 'phone',
}

function interpolate(text: string, data: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => data[k] ?? '')
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(-1)        // -1 = not started
  const [leadData, setLeadData] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  // Open chat → fetch step 0 greeting
  const startChat = async () => {
    setOpen(true)
    if (step !== -1) return
    setLoading(true)
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: 0, leadData: {} }),
    })
    const data = await res.json()
    setMessages([{ role: 'bot', text: data.text }])
    setStep(1)
    setLoading(false)
  }

  const sendMessage = async () => {
    if (!input.trim() || loading || done) return
    const userText = input.trim()
    setInput('')

    // Record user answer
    const fieldKey = FIELD_MAP[step]
    const newLeadData = fieldKey ? { ...leadData, [fieldKey]: userText === 'skip' ? '' : userText } : leadData
    setLeadData(newLeadData)
    setMessages((m) => [...m, { role: 'user', text: userText }])
    setLoading(true)

    const nextStep = step + 1

    // Step 7 = final step, save lead first
    if (nextStep > 6) {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: -1, leadData: newLeadData }),
      })
    }

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: nextStep, leadData: newLeadData }),
    })
    const data = await res.json()
    const botText = interpolate(data.text, newLeadData)
    setMessages((m) => [...m, { role: 'bot', text: botText }])
    setStep(nextStep)
    if (nextStep >= 6) setDone(true)
    setLoading(false)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={startChat}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-xl shadow-blue-500/30 hover:bg-blue-400 transition-colors cursor-pointer"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x"  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}><X className="w-5 h-5" /></motion.span>
            : <motion.span key="mc" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}><MessageCircle className="w-5 h-5" /></motion.span>
          }
        </AnimatePresence>

        {/* Unread dot */}
        {!open && (
          <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#050508] animate-pulse" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-1.5rem)] rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10 flex flex-col"
            style={{ height: 500, background: '#0d0d12' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8" style={{ background: 'rgba(59,130,246,0.08)' }}>
              <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center flex-shrink-0">
                <Cpu className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
              </div>
              <div>
                <div className="text-[13px] font-semibold text-white">Mia — Milestone AI</div>
                <div className="flex items-center gap-1.5 text-[11px] text-green-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Online now
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-white/30 hover:text-white/70 transition-colors cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-blue-500 text-white rounded-br-sm'
                        : 'bg-white/8 text-white/80 rounded-bl-sm border border-white/8'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white/8 border border-white/8 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400/60 animate-bounce" style={{ animationDelay: `${i * 0.12}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/8 flex gap-2.5">
              <input
                className="flex-1 bg-white/6 border border-white/10 rounded-xl px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none focus:border-blue-500/40 transition-colors"
                placeholder={done ? 'Chat ended — thank you!' : 'Type your answer…'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                disabled={done || loading}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading || done}
                className="w-9 h-9 rounded-xl bg-blue-500 disabled:opacity-30 flex items-center justify-center text-white hover:bg-blue-400 transition-colors cursor-pointer flex-shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
