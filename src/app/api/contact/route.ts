import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Message from '@/models/Message'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, phone, service, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    await connectDB()

    const doc = await Message.create({ name, email, company, phone, service, message })

    return NextResponse.json({ success: true, id: doc._id }, { status: 201 })
  } catch (err) {
    console.error('[contact]', err)
    return NextResponse.json({ error: 'Server error. Please try again.' }, { status: 500 })
  }
}
