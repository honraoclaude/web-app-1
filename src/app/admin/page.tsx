'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Cpu, Users, MessageSquare, TrendingUp, LogOut, RefreshCw } from 'lucide-react'
import type { Lead, Message } from '@/lib/types'

const STATUS_COLORS: Record<string, string> = {
  new: 'badge-new', contacted: 'badge-contacted', qualified: 'badge-qualified', closed: 'badge-closed',
  unread: 'badge-unread', read: 'badge-read', replied: 'badge-replied',
}

function Badge({ status }: { status: string }) {
  return (
    <span className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full ${STATUS_COLORS[status] ?? ''}`}>
      {status}
    </span>
  )
}

export default function AdminDashboard() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [tab, setTab] = useState<'leads' | 'messages'>('leads')
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const [lRes, mRes] = await Promise.all([
        fetch('/api/admin/leads'),
        fetch('/api/admin/messages'),
      ])
      if (lRes.status === 401 || mRes.status === 401) { router.push('/admin/login'); return }
      const lData = await lRes.json()
      const mData = await mRes.json()
      setLeads(lData.leads ?? [])
      setMessages(mData.messages ?? [])
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => { fetchData() }, [fetchData])

  const logout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.push('/admin/login')
  }

  const updateLeadStatus = async (id: string, status: string) => {
    await fetch('/api/admin/leads', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
    setLeads((l) => l.map((x) => (x._id === id ? { ...x, status: status as Lead['status'] } : x)))
  }

  const updateMsgStatus = async (id: string, status: string) => {
    await fetch('/api/admin/messages', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
    setMessages((m) => m.map((x) => (x._id === id ? { ...x, status: status as Message['status'] } : x)))
  }

  const deleteLead = async (id: string) => {
    await fetch('/api/admin/leads', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    setLeads((l) => l.filter((x) => x._id !== id))
  }

  const deleteMsg = async (id: string) => {
    await fetch('/api/admin/messages', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    setMessages((m) => m.filter((x) => x._id !== id))
  }

  const stats = [
    { icon: Users,        label: 'Total Leads',    value: leads.length,                             sub: `${leads.filter((l) => l.status === 'new').length} new` },
    { icon: MessageSquare,label: 'Messages',        value: messages.length,                          sub: `${messages.filter((m) => m.status === 'unread').length} unread` },
    { icon: TrendingUp,   label: 'Qualified Leads', value: leads.filter((l) => l.status === 'qualified').length, sub: 'ready to close' },
    { icon: Cpu,          label: 'Chatbot Leads',   value: leads.filter((l) => l.source === 'chatbot').length,   sub: 'via AI agent' },
  ]

  return (
    <div className="min-h-screen">
      {/* Topbar */}
      <div className="border-b border-white/8 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
            <Cpu className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-[13px] font-bold text-white">Admin Dashboard</span>
          <span className="text-[11px] text-white/25 ml-1">· Milestone Global IT</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={fetchData} className="w-8 h-8 flex items-center justify-center text-white/35 hover:text-white/70 transition-colors cursor-pointer rounded-lg hover:bg-white/5">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button onClick={logout} className="flex items-center gap-1.5 text-[12px] text-white/35 hover:text-white/70 transition-colors cursor-pointer">
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </button>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="icon-box w-8 h-8">
                  <s.icon className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-[11px] text-white/35 font-medium">{s.label}</span>
              </div>
              <div className="text-2xl font-bold text-white">{loading ? '—' : s.value}</div>
              <div className="text-[11px] text-white/25 mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl border border-white/8 w-fit mb-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {(['leads', 'messages'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${tab === t ? 'bg-blue-500 text-white' : 'text-white/35 hover:text-white/70'}`}>
              {t === 'leads' ? `Leads (${leads.length})` : `Messages (${messages.length})`}
            </button>
          ))}
        </div>

        {/* Leads table */}
        {tab === 'leads' && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-white/6">
                    {['Name', 'Email', 'Business', 'Challenge', 'Source', 'Status', 'Date', ''].map((h) => (
                      <th key={h} className="text-left px-4 py-3.5 text-[11px] font-semibold text-white/30 uppercase tracking-widest whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-white/25 text-[13px]">Loading…</td></tr>
                  ) : leads.length === 0 ? (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-white/25 text-[13px]">No leads yet. They'll appear here once the chatbot or contact form receives submissions.</td></tr>
                  ) : leads.map((l) => (
                    <tr key={l._id} className="border-b border-white/4 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 text-white/80 font-medium whitespace-nowrap">{l.name}</td>
                      <td className="px-4 py-3.5 text-white/45 whitespace-nowrap">{l.email}</td>
                      <td className="px-4 py-3.5 text-white/45 max-w-[120px] truncate">{l.businessType}</td>
                      <td className="px-4 py-3.5 text-white/35 max-w-[160px] truncate">{l.challenge}</td>
                      <td className="px-4 py-3.5">
                        <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${l.source === 'chatbot' ? 'badge-new' : 'badge-read'}`}>{l.source}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={l.status}
                          onChange={(e) => updateLeadStatus(l._id!, e.target.value)}
                          className="text-[11px] bg-transparent border border-white/10 rounded-lg px-2 py-1 text-white/60 cursor-pointer"
                        >
                          {['new','contacted','qualified','closed'].map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-white/25 whitespace-nowrap text-[11.5px]">{l.createdAt ? new Date(l.createdAt).toLocaleDateString('en-GB') : '—'}</td>
                      <td className="px-4 py-3.5">
                        <button onClick={() => deleteLead(l._id!)} className="text-[11px] text-red-400/50 hover:text-red-400 transition-colors cursor-pointer">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Messages table */}
        {tab === 'messages' && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-white/6">
                    {['Name', 'Email', 'Company', 'Service', 'Message', 'Status', 'Date', ''].map((h) => (
                      <th key={h} className="text-left px-4 py-3.5 text-[11px] font-semibold text-white/30 uppercase tracking-widest whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-white/25 text-[13px]">Loading…</td></tr>
                  ) : messages.length === 0 ? (
                    <tr><td colSpan={8} className="px-4 py-8 text-center text-white/25 text-[13px]">No messages yet. They'll appear here once the contact form receives submissions.</td></tr>
                  ) : messages.map((m) => (
                    <tr key={m._id} className="border-b border-white/4 hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 text-white/80 font-medium whitespace-nowrap">{m.name}</td>
                      <td className="px-4 py-3.5 text-white/45 whitespace-nowrap">{m.email}</td>
                      <td className="px-4 py-3.5 text-white/35">{m.company ?? '—'}</td>
                      <td className="px-4 py-3.5 text-white/35 whitespace-nowrap">{m.service ?? '—'}</td>
                      <td className="px-4 py-3.5 text-white/45 max-w-[200px]">
                        <span title={m.message} className="truncate block max-w-[180px]">{m.message}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={m.status}
                          onChange={(e) => updateMsgStatus(m._id!, e.target.value)}
                          className="text-[11px] bg-transparent border border-white/10 rounded-lg px-2 py-1 text-white/60 cursor-pointer"
                        >
                          {['unread','read','replied'].map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-white/25 whitespace-nowrap text-[11.5px]">{m.createdAt ? new Date(m.createdAt).toLocaleDateString('en-GB') : '—'}</td>
                      <td className="px-4 py-3.5">
                        <button onClick={() => deleteMsg(m._id!)} className="text-[11px] text-red-400/50 hover:text-red-400 transition-colors cursor-pointer">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
