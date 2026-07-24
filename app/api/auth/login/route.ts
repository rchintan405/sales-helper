import { NextResponse } from 'next/server';
import { AuthController } from '@/backend/auth/auth.controller';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await AuthController.login(body);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    const response = NextResponse.json({
      message: 'Login successful',
      user: result.user,
      token: result.token,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
