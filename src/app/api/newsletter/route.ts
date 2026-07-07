import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }
    await db.newsletter.create({ data: { email } });
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    if (msg.includes('Unique')) {
      return NextResponse.json({ success: true, message: 'Already subscribed' });
    }
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}