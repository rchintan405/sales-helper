import bcrypt from 'bcryptjs';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { signJWT } from '../lib/jwt';

export class AuthService {
  static async signup(email: string, password: string) {
    if (!email || !password) {
      return { error: 'Email and password are required', status: 400 };
    }

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (existingUser) {
      return { error: 'User with this email already exists', status: 409 };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await db.insert(users).values({
      email,
      password: hashedPassword,
    }).returning({
      id: users.id,
      email: users.email,
    });

    return { user: newUser, status: 201 };
  }

  static async login(email: string, password: string) {
    if (!email || !password) {
      return { error: 'Email and password are required', status: 400 };
    }

    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
      return { error: 'Invalid email or password', status: 401 };
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return { error: 'Invalid email or password', status: 401 };
    }

    const token = await signJWT({
      userId: user.id,
      email: user.email,
    });

    return {
      user: { id: user.id, email: user.email },
      token,
      status: 200,
    };
  }

  static async getUserProfile(userId: string) {
    const user = await db.query.users.findFirst({
      where: eq(users.id, userId),
      columns: {
        id: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      return { error: 'User not found', status: 404 };
    }

    return { user, status: 200 };
  }
}
