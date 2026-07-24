import { SignJWT, jwtVerify } from 'jose';

// Single stable secret — used consistently for both signing and verification.
// We derive a fixed Uint8Array once from a deterministic string so that
// sign and verify always agree even across hot-reloads.
const FALLBACK_SECRET = 'supersecretjwtkey1234567890!@#$';
const SECRET_BYTES = new TextEncoder().encode(FALLBACK_SECRET);

export async function signJWT(payload: { userId: string; email: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(SECRET_BYTES);
}

export async function verifyJWT(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_BYTES);
    return payload as { userId: string; email: string };
  } catch (error: any) {
    console.error('[JWT] Verification error:', error?.code, error?.message);
    return null;
  }
}
