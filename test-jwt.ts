import { db } from './backend/db/index.js';
import { users } from './backend/db/schema.js';
import { signJWT } from './backend/lib/jwt.js';

async function test() {
  const user = await db.query.users.findFirst();
  console.log('User:', user?.email);
  if (!user) return;
  
  const token = await signJWT({ userId: user.id, email: user.email });
  console.log('Token generated:', token);
  
  const res = await fetch('http://localhost:4020/api/auth/me', {
    headers: {
      'Cookie': `token=${token}`
    }
  });
  
  console.log('Auth Me Status:', res.status);
  const data = await res.text();
  console.log('Auth Me Data:', data);
  process.exit(0);
}

test();
