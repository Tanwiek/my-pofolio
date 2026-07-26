import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const slug = searchParams.get('slug');

    if (slug) {
      const project = await prisma.project.findUnique({
        where: { slug },
      });
      return NextResponse.json({ success: true, project });
    }

    const where: any = { published: true };
    if (category) {
      where.category = category;
    }

    const projects = await prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, projects });
  } catch (error) {
    console.error('Fetch Public Projects Error:', error);
    return NextResponse.json({ error: 'Failed to fetch public projects' }, { status: 500 });
  }
}
