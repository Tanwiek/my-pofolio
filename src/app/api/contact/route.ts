import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { name, email, subject, content } = await req.json();

    if (!name || !email || !content) {
      return NextResponse.json({ error: 'Name, email, and content are required' }, { status: 400 });
    }

    const message = await prisma.message.create({
      data: {
        name,
        email,
        subject: subject || 'General Inquiry',
        content,
      },
    });

    return NextResponse.json({ success: true, messageId: message.id });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Failed to submit message' }, { status: 500 });
  }
}
