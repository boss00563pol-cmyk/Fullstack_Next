import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

const getUserIdFromRequest = (req: NextRequest) => {
  const sessionId = req.cookies.get('session_user')?.value;
  return sessionId ? Number(sessionId) : null;
};

export async function GET(req: NextRequest) {
  const userId = getUserIdFromRequest(req);
  if (!userId) return unauthorized();
  const tasks = await prisma.task.findMany({ where: { userId } });
  return NextResponse.json(tasks);
}

export async function POST(req: NextRequest) {
  const userId = getUserIdFromRequest(req);
  if (!userId) return unauthorized();
  const { title, description, imageUrl, category } = await req.json();
  if (!title) {
    return NextResponse.json({ error: 'Missing required' }, { status: 400 });
  }
  const task = await prisma.task.create({
    data: { title, description, imageUrl, category: category ?? 'Sport', userId },
  });
  return NextResponse.json(task);
}

export async function PUT(req: NextRequest) {
  const userId = getUserIdFromRequest(req);
  if (!userId) return unauthorized();
  const { id, title, description, imageUrl, category, completed } = await req.json();
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) return unauthorized();
  const task = await prisma.task.update({
    where: { id },
    data: { title, description, imageUrl, category, completed },
  });
  return NextResponse.json(task);
}

export async function DELETE(req: NextRequest) {
  const userId = getUserIdFromRequest(req);
  if (!userId) return unauthorized();
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  const existing = await prisma.task.findFirst({ where: { id, userId } });
  if (!existing) return unauthorized();
  await prisma.task.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
