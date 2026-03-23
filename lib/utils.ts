import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'THB'): string {
  if (currency === 'TG') {
    return `${amount.toLocaleString()} TG`;
  }
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date, locale = 'en'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function generateAffiliateCode(username: string): string {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TQ-${username.substring(0, 3).toUpperCase()}-${random}`;
}

export function calculateRank(tgCoins: number): 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' {
  if (tgCoins >= 50000) return 'diamond';
  if (tgCoins >= 20000) return 'platinum';
  if (tgCoins >= 5000) return 'gold';
  if (tgCoins >= 1000) return 'silver';
  return 'bronze';
}

export function getRankColor(rank: string): string {
  const colors: Record<string, string> = {
    bronze: '#cd7f32',
    silver: '#c0c0c0',
    gold: '#f59e0b',
    platinum: '#e5e4e2',
    diamond: '#b9f2ff',
  };
  return colors[rank] || colors.bronze;
}

export function getRankIcon(rank: string): string {
  const icons: Record<string, string> = {
    bronze: '🥉',
    silver: '🥈',
    gold: '🥇',
    platinum: '💎',
    diamond: '👑',
  };
  return icons[rank] || '🥉';
}

export function getAffiliateLevel(referralCount: number) {
  if (referralCount >= 51) return { level: 5, rate: 0.15, name: 'Diamond Partner', color: '#b9f2ff' };
  if (referralCount >= 31) return { level: 4, rate: 0.12, name: 'Platinum Partner', color: '#e5e4e2' };
  if (referralCount >= 16) return { level: 3, rate: 0.10, name: 'Gold Partner', color: '#f59e0b' };
  if (referralCount >= 6)  return { level: 2, rate: 0.07, name: 'Silver Partner', color: '#c0c0c0' };
  return { level: 1, rate: 0.05, name: 'Bronze Partner', color: '#cd7f32' };
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function getTimeAgo(date: string, t: (key: string) => string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return t('justNow') || 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export const AFFILIATE_LEVELS = [
  { level: 1, name: 'Bronze Partner', min_referrals: 0, max_referrals: 5, rate: 5, color: '#cd7f32', icon: '🥉' },
  { level: 2, name: 'Silver Partner', min_referrals: 6, max_referrals: 15, rate: 7, color: '#c0c0c0', icon: '🥈' },
  { level: 3, name: 'Gold Partner', min_referrals: 16, max_referrals: 30, rate: 10, color: '#f59e0b', icon: '🥇' },
  { level: 4, name: 'Platinum Partner', min_referrals: 31, max_referrals: 50, rate: 12, color: '#e5e4e2', icon: '💎' },
  { level: 5, name: 'Diamond Partner', min_referrals: 51, max_referrals: Infinity, rate: 15, color: '#b9f2ff', icon: '👑' },
];

export const DAILY_REWARDS = [
  { day: 1, tg: 10, item: null },
  { day: 2, tg: 15, item: null },
  { day: 3, tg: 20, item: null },
  { day: 4, tg: 25, item: null },
  { day: 5, tg: 30, item: null },
  { day: 6, tg: 50, item: null },
  { day: 7, tg: 100, item: 'Lootbox x1' },
];
