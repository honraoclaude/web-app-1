import { NextRequest, NextResponse } from 'next/server'
import { getAdminFromCookie } from '@/lib/auth'
import { connectDB } from '@/lib/mongodb'
import Lead from '@/models/Lead'

async function guard() {
  const admin = await getAdminFromCookie()
  if (!admin) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  return null
}

// GET /api/admin/leads
export async function GET() {
  const err = await guard()
  if (err) return err

  await connectDB()
  const leads = await Lead.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json({ leads })
}

// PATCH /api/admin/leads  — update status
export async function PATCH(req: NextRequest) {
  const err = await guard()
  if (err) return err

  const { id, status } = await req.json()
  if (!id || !status) return NextResponse.json({ error: 'id and status required.' }, { status: 400 })

  await connectDB()
  const lead = await Lead.findByIdAndUpdate(id, { status }, { new: true })
  if (!lead) return NextResponse.json({ error: 'Lead not found.' }, { status: 404 })

  return NextResponse.json({ lead })
}

// DELETE /api/admin/leads
export async function DELETE(req: NextRequest) {
  const err = await guard()
  if (err) return err

  const { id } = await req.json()
  await connectDB()
  await Lead.findByIdAndDelete(id)
  return NextResponse.json({ success: true })
}
