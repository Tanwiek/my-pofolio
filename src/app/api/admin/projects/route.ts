import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all projects from database
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, projects });
  } catch (error) {
    console.error('Fetch Projects API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

// POST create a new project in database
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, subtitle, category, subCategory, summary, content, coverImage, techStack, demoUrl, githubUrl } = body;

    if (!title || !category || !summary) {
      return NextResponse.json({ error: 'Title, category, and summary are required' }, { status: 400 });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4);

    const project = await prisma.project.create({
      data: {
        slug,
        title,
        subtitle: subtitle || title,
        category,
        subCategory: subCategory || 'General',
        summary,
        content: content || summary,
        coverImage: coverImage || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        techStack: techStack || 'TypeScript, Next.js, Node.js',
        demoUrl,
        githubUrl,
        published: true,
      },
    });

    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error('Create Project API Error:', error);
    return NextResponse.json({ error: 'Failed to create project in database' }, { status: 500 });
  }
}

// DELETE a project from database
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete Project API Error:', error);
    return NextResponse.json({ error: 'Failed to delete project from database' }, { status: 500 });
  }
}
