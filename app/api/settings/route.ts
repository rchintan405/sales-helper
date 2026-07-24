import { NextResponse } from 'next/server';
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

export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userSettings = await db.query.settings.findFirst({
      where: eq(settings.userId, userId),
    });

    return NextResponse.json({ data: userSettings || {} }, { status: 200 });
  } catch (error) {
    console.error('Settings GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    // Check if settings exist
    const existing = await db.query.settings.findFirst({
      where: eq(settings.userId, userId),
    });

    const settingsData = {
      companyName: body.companyName,
      website: body.website,
      companyEmail: body.companyEmail,
      phone: body.phone,
      logoUrl: body.logoUrl,
      primaryColor: body.primaryColor,
      userName: body.userName,
      // Pricing & Technology fields
      techStack: body.techStack ?? null,
      currency: body.currency || 'USD',
      experienceYears: body.experienceYears || null,
      defaultMarkup: body.defaultMarkup || '20',
      updatedAt: new Date(),
    };

    let result;
    if (existing) {
      const updated = await db.update(settings)
        .set(settingsData)
        .where(eq(settings.userId, userId))
        .returning();
      result = updated[0];
    } else {
      const inserted = await db.insert(settings)
        .values({ userId, ...settingsData })
        .returning();
      result = inserted[0];
    }

    return NextResponse.json({ data: result }, { status: 200 });
  } catch (error) {
    console.error('Settings POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
