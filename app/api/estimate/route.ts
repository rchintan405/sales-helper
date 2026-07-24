import { NextResponse } from 'next/server';
import { AiController } from '@/backend/ai/ai.controller';
import { db } from '@/backend/db';
import { settings } from '@/backend/db/schema';
import { eq } from 'drizzle-orm';
import { verifyJWT } from '@/backend/lib/jwt';

async function getUserIdFromRequest(request: Request) {
  let userId = request.headers.get('x-user-id');
  if (userId) return userId;
  
  let token = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }
  
  if (!token) return null;
  
  try {
    const payload = await verifyJWT(token);
    if (!payload) return null;
    return payload.userId as string;
  } catch (error) {
    return null;
  }
}

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const userId = await getUserIdFromRequest(request);
    let userSettings = null;
    if (userId) {
      userSettings = await db.query.settings.findFirst({
        where: eq(settings.userId, userId),
      });
    }

    const result = await AiController.estimate({ ...body, templateType: body.templateType }, userSettings);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      data: result.data,
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
