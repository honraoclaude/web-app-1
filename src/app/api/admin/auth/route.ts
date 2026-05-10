import { NextRequest, NextResponse } from 'next/server'
import { validateAdminCredentials, signAdminToken, COOKIE_NAME, COOKIE_MAX_AGE } from '@/lib/auth'

// POST /api/admin/auth  — login
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required.' }, { status: 400 })
    }

    if (!validateAdminCredentials(email, password)) {
      return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 })
    }

    const token = signAdminToken(email)

    const res = NextResponse.json({ success: true })
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: COOKIE_MAX_AGE,
      path: '/',
    })

    return res
  } catch (err) {
    console.error('[auth]', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}

// DELETE /api/admin/auth  — logout
export async function DELETE() {
  const res = NextResponse.json({ success: true })
  res.cookies.delete(COOKIE_NAME)
  return res
}
