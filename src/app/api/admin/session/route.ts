import { NextResponse } from 'next/server';
import { getSessionAdmin, login, logout } from '@/lib/auth';

// Who is signed in?
export async function GET() {
  try {
    const admin = await getSessionAdmin();
    return NextResponse.json({ email: admin?.email ?? null });
  } catch (error) {
    console.error('Session check failed:', error);
    return NextResponse.json({ email: null }, { status: 503 });
  }
}

// Sign in
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = body?.email;
  const password = body?.password;
  if (typeof email !== 'string' || typeof password !== 'string' || password.length > 1024) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }
  try {
    if (!(await login(email, password))) {
      return NextResponse.json({ error: 'Invalid email or password. Please try again.' }, { status: 401 });
    }
    return NextResponse.json({ email });
  } catch (error) {
    console.error('Login failed:', error);
    return NextResponse.json({ error: 'Login is unavailable right now. Please try again later.' }, { status: 503 });
  }
}

// Sign out
export async function DELETE() {
  await logout();
  return NextResponse.json({ email: null });
}
