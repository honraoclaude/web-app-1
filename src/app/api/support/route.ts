import { NextRequest, NextResponse } from 'next/server'
import { runSupportAgent } from '@/lib/support-agent'

export async function POST(req: NextRequest) {
  try {
    const { message, customerName, customerEmail, history } = await req.json()

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'message is required' }, { status: 400 })
    }

    const result = await runSupportAgent({
      message: message.trim(),
      customerName: customerName?.trim(),
      customerEmail: customerEmail?.trim(),
      history: Array.isArray(history) ? history : [],
    })

    return NextResponse.json(result)
  } catch (err) {
    console.error('[Support Agent]', err)
    return NextResponse.json({ error: 'Agent error — please try again' }, { status: 500 })
  }
}
