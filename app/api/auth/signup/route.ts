import { NextResponse } from 'next/server';
import { AuthController } from '@/backend/auth/auth.controller';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await AuthController.signup(body);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      message: 'User registered successfully',
      user: result.user,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
