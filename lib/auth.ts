import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { query, queryOne } from './db';
import type { User } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';
const JWT_EXPIRES = process.env.JWT_EXPIRES_IN || '7d';

export function signToken(payload: object): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES } as jwt.SignOptions);
}

export function verifyToken(token: string): jwt.JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
  } catch {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('tq_token')?.value;
    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload?.userId) return null;

    const user = await queryOne<User>(
      'SELECT id, username, email, role, rank, tg_coins, avatar, affiliate_code, is_vip, vip_expires_at, created_at, last_login, is_online FROM users WHERE id = ?',
      [payload.userId]
    );

    return user;
  } catch {
    return null;
  }
}

export async function updateLastLogin(userId: number): Promise<void> {
  await query('UPDATE users SET last_login = NOW(), is_online = 1 WHERE id = ?', [userId]);
}

export async function checkDailyLogin(userId: number): Promise<{ canClaim: boolean; day: number; reward: number }> {
  const lastClaim = await queryOne<{ last_daily_login: string; daily_streak: number }>(
    'SELECT last_daily_login, daily_streak FROM users WHERE id = ?',
    [userId]
  );

  if (!lastClaim) return { canClaim: false, day: 1, reward: 10 };

  const lastDate = lastClaim.last_daily_login ? new Date(lastClaim.last_daily_login) : null;
  const today = new Date();
  const isNewDay = !lastDate || today.toDateString() !== lastDate.toDateString();

  const streak = (lastClaim.daily_streak || 0) % 7 + 1;
  const rewards = [10, 15, 20, 25, 30, 50, 100];

  return {
    canClaim: isNewDay,
    day: streak,
    reward: rewards[streak - 1] || 10,
  };
}
