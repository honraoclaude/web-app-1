import Anthropic from '@anthropic-ai/sdk'
import nodemailer from 'nodemailer'
import { searchKnowledgeBase } from './kb-search'
import { connectDB } from './mongodb'
import Message from '@/models/Message'

const client = new Anthropic()

// ─── Tool definitions ────────────────────────────────────────────────────────

const tools: Anthropic.Tool[] = [
  {
    name: 'search_kb',
    description:
      'Search the Milestone Global IT knowledge base for answers about services, pricing, setup, security, integrations, and processes. Always call this first before answering any customer question.',
    input_schema: {
      type: 'object' as const,
      properties: {
        query: { type: 'string', description: 'The customer question or topic to search for' },
      },
      required: ['query'],
    },
  },
  {
    name: 'create_ticket',
    description:
      'Create a support ticket when the knowledge base cannot resolve the issue or the customer explicitly needs human assistance. Requires customer name and email.',
    input_schema: {
      type: 'object' as const,
      properties: {
        name: { type: 'string', description: 'Customer full name' },
        email: { type: 'string', description: 'Customer email address' },
        subject: { type: 'string', description: 'Brief one-line description of the issue' },
        description: { type: 'string', description: 'Full details of the customer issue' },
        priority: { type: 'string', enum: ['low', 'medium', 'high'], description: 'Ticket priority based on urgency' },
      },
      required: ['name', 'email', 'subject', 'description', 'priority'],
    },
  },
  {
    name: 'send_email',
    description: 'Send a confirmation or follow-up email to the customer.',
    input_schema: {
      type: 'object' as const,
      properties: {
        to: { type: 'string', description: 'Recipient email address' },
        subject: { type: 'string', description: 'Email subject line' },
        body: { type: 'string', description: 'Plain-text email body' },
      },
      required: ['to', 'subject', 'body'],
    },
  },
]

// ─── Tool execution ──────────────────────────────────────────────────────────

async function executeTool(name: string, input: Record<string, string>): Promise<string> {
  if (name === 'search_kb') {
    const results = searchKnowledgeBase(input.query)
    if (results.length === 0) return 'No relevant information found in the knowledge base.'
    return JSON.stringify(
      results.map((r) => ({ category: r.category, question: r.question, answer: r.answer }))
    )
  }

  if (name === 'create_ticket') {
    await connectDB()
    const ticketId = `TKT-${Date.now()}`
    await Message.create({
      name: input.name,
      email: input.email,
      company: ticketId,
      service: `[${input.priority.toUpperCase()}] ${input.subject}`,
      message: input.description,
      status: 'unread',
    })
    return JSON.stringify({ success: true, ticket_id: ticketId })
  }

  if (name === 'send_email') {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log(`[Email skipped — SMTP not configured] To: ${input.to} | Subject: ${input.subject}`)
      return JSON.stringify({ success: true, note: 'Email logged (configure SMTP_USER and SMTP_PASS to send real emails)' })
    }
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
    await transporter.sendMail({
      from: `"Milestone Global IT" <${process.env.SMTP_USER}>`,
      to: input.to,
      subject: input.subject,
      text: input.body,
    })
    return JSON.stringify({ success: true })
  }

  return JSON.stringify({ error: 'Unknown tool' })
}

// ─── System prompt ───────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a friendly and professional customer support agent for Milestone Global IT Limited — a company that deploys intelligent AI agents for local businesses.

Your rules:
1. ALWAYS call search_kb before answering any question — never guess or make up information
2. If the KB has the answer, reply clearly and helpfully using that information
3. If the KB does not have the answer AND you have the customer's name and email, create a support ticket and send them a confirmation email
4. If you need to create a ticket but don't have the customer's name or email, ask for them first
5. Be concise, warm, and professional — no corporate jargon
6. Never invent pricing, features, or company details not in the KB`

import type { ConversationTurn } from '@/lib/types'

// ─── Public interface ────────────────────────────────────────────────────────

export type { ConversationTurn }

export interface SupportAgentInput {
  message: string
  customerName?: string
  customerEmail?: string
  history?: ConversationTurn[]
}

export interface SupportAgentOutput {
  reply: string
  ticketCreated: boolean
  ticketId?: string
  emailSent: boolean
}

export async function runSupportAgent(input: SupportAgentInput): Promise<SupportAgentOutput> {
  const historyMessages: Anthropic.MessageParam[] = (input.history ?? []).map((h) => ({
    role: h.role,
    content: h.content,
  }))

  const currentContent = [
    input.customerName ? `[Customer name: ${input.customerName}]` : null,
    input.customerEmail ? `[Customer email: ${input.customerEmail}]` : null,
    input.message,
  ]
    .filter(Boolean)
    .join('\n')

  const messages: Anthropic.MessageParam[] = [
    ...historyMessages,
    { role: 'user', content: currentContent },
  ]

  let ticketCreated = false
  let ticketId: string | undefined
  let emailSent = false

  // ─── Agentic loop ────────────────────────────────────────────────────────
  while (true) {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      tools,
      messages,
    })

    if (response.stop_reason === 'tool_use') {
      const toolUseBlocks = response.content.filter(
        (b): b is Anthropic.ToolUseBlock => b.type === 'tool_use'
      )

      messages.push({ role: 'assistant', content: response.content })

      const toolResults: Anthropic.ToolResultBlockParam[] = []

      for (const toolUse of toolUseBlocks) {
        const toolInput = toolUse.input as Record<string, string>
        const result = await executeTool(toolUse.name, toolInput)
        const parsed = JSON.parse(result)

        if (toolUse.name === 'create_ticket' && parsed.success) {
          ticketCreated = true
          ticketId = parsed.ticket_id
        }
        if (toolUse.name === 'send_email' && parsed.success) {
          emailSent = true
        }

        toolResults.push({ type: 'tool_result', tool_use_id: toolUse.id, content: result })
      }

      messages.push({ role: 'user', content: toolResults })
    } else {
      const textBlock = response.content.find((b): b is Anthropic.TextBlock => b.type === 'text')
      return {
        reply: textBlock?.text ?? 'Sorry, something went wrong. Please contact us at hello@milestoneglobalit.com.',
        ticketCreated,
        ticketId,
        emailSent,
      }
    }
  }
}
