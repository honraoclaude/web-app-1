import { NextRequest, NextResponse } from 'next/server'
import { getAdminFromCookie } from '@/lib/auth'
import { connectDB } from '@/lib/mongodb'
import Message from '@/models/Message'

async function guard() {
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  return null
}

// GET /api/admin/messages
export async function GET() {
  const err = await guard()
  if (err) return err

  await connectDB()
  const messages = await Message.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json({ messages })
}

// PATCH /api/admin/messages  — update status
export async function PATCH(req: NextRequest) {
  const err = await guard()
  if (err) return err

  const { id, status } = await req.json()
  await connectDB()
  const msg = await Message.findByIdAndUpdate(id, { status }, { new: true })
  if (!msg) return NextResponse.json({ error: 'Message not found.' }, { status: 404 })

  return NextResponse.json({ message: msg })
}

// DELETE /api/admin/messages
export async function DELETE(req: NextRequest) {
  const err = await guard()
  if (err) return err

  const { id } = await req.json()
  await connectDB()
  await Message.findByIdAndDelete(id)
  return NextResponse.json({ success: true })
}
