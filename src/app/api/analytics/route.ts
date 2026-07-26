import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { type, path, meta } = await req.json();

    const event = await prisma.analyticsEvent.create({
      data: {
        type: type || 'PAGE_VIEW',
        path: path || '/',
        meta: meta ? JSON.stringify(meta) : null,
      },
    });

    return NextResponse.json({ success: true, eventId: event.id });
  } catch (error) {
    console.error('Analytics log error:', error);
    return NextResponse.json({ success: false });
  }
}
