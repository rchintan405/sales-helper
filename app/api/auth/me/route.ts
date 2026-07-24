import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/backend/lib/jwt';
import { AuthController } from '@/backend/auth/auth.controller';

export async function GET(request: Request) {
  try {
    let token = null;
    const authHeader = request.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }

    console.log('[Auth/Me] Token exists:', !!token);

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized - no token' },
        { status: 401 }
      );
    }

    const payload = await verifyJWT(token);
    console.log('[Auth/Me] Payload exists:', !!payload);

    if (!payload) {
      console.log('[Auth/Me] Token validation failed');
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const result = await AuthController.me(payload.userId);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ user: result.user });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
