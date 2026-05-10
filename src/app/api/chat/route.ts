import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Lead from '@/models/Lead'

// Scripted chatbot flow — save lead when all fields collected
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { step, leadData } = body as {
      step: number
      leadData: Record<string, string>
    }

    // Step -1: save complete lead to DB
    if (step === -1) {
      if (!leadData.name || !leadData.email || !leadData.businessType || !leadData.challenge) {
        return NextResponse.json({ error: 'Incomplete lead data.' }, { status: 400 })
      }
      await connectDB()
      await Lead.create({
        name:         leadData.name,
        email:        leadData.email,
        phone:        leadData.phone,
        businessType: leadData.businessType,
        challenge:    leadData.challenge,
        contactTime:  leadData.contactTime,
        source:       'chatbot',
        status:       'new',
      })
      return NextResponse.json({ success: true })
    }

    // Return next bot message for the given step
    const responses: Record<number, string> = {
      0: "Hi there! 👋 I'm Mia, your Milestone AI assistant. I'd love to learn about your business so we can show you how AI can transform it. What's your name?",
      1: "Great to meet you, {name}! What's your email address? (We'll only use it to follow up with you.)",
      2: "Perfect. What type of business do you run? (e.g. restaurant, salon, plumbing, retail store…)",
      3: "Got it! What's the biggest challenge your business faces right now? (e.g. missed calls, slow bookings, staff overload…)",
      4: "Thanks for sharing! When is the best time for one of our specialists to reach out — morning, afternoon, or evening?",
      5: "Excellent! One last thing — what's your phone number so we can reach you? (Optional, you can skip by typing 'skip')",
      6: "You're all set, {name}! 🎉 Our team will reach out to {email} within 24 hours. In the meantime, feel free to explore our services or contact us directly.",
    }

    const text = responses[step] ?? "Thanks for chatting with us! Our team will be in touch soon."
    return NextResponse.json({ text })
  } catch (err) {
    console.error('[chat]', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
