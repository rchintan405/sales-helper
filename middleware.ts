import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';


const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'supersecretjwtkey1234567890!@#$'
);

export async function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
