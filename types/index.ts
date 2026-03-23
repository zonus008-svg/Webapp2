export interface User {
  id: number;
  username: string;
  email: string;
  role: 'user' | 'vip' | 'admin' | 'superadmin';
  rank: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  tg_coins: number;
  avatar?: string;
  affiliate_code: string;
  referred_by?: string;
  is_vip: boolean;
  vip_expires_at?: string;
  created_at: string;
  last_login?: string;
  is_online: boolean;
}

export interface Product {
  id: number;
  name: string;
  category: 'ea' | 'indicator' | 'vps' | 'iq_option' | 'ea_hosting';
  price: number;
  tg_price?: number;
  description: string;
  features: string[];
  duration?: number; // in days
  image?: string;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
}

export interface Transaction {
  id: number;
  user_id: number;
  type: 'deposit' | 'withdrawal' | 'purchase' | 'lootbox' | 'daily_login' | 'affiliate' | 'refund';
  amount: number;
  tg_amount?: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  payment_method?: string;
  slip_image?: string;
  description: string;
  created_at: string;
  admin_note?: string;
}

export interface Subscription {
  id: number;
  user_id: number;
  product_id: number;
  product?: Product;
  started_at: string;
  expires_at: string;
  status: 'active' | 'expired' | 'cancelled';
  ea_server_id?: string;
  ea_account_id?: string;
}

export interface AffiliateLevel {
  level: number;
  name: string;
  min_referrals: number;
  commission_rate: number;
  bonus_tg: number;
  color: string;
  icon: string;
}

export interface LootboxItem {
  id: number;
  name: string;
  type: 'tg_coins' | 'subscription' | 'discount' | 'special';
  value: number;
  probability: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  image?: string;
}

export interface LootboxResult {
  item: LootboxItem;
  animation_type: string;
}

export interface EAServer {
  id: string;
  user_id: number;
  name: string;
  broker: string;
  account_number: string;
  balance: number;
  equity: number;
  profit: number;
  status: 'running' | 'stopped' | 'error';
  ea_name: string;
  vps_location: string;
  last_updated: string;
}

export interface ForexNews {
  id: string;
  date: string;
  time: string;
  currency: string;
  impact: 'high' | 'medium' | 'low';
  event: string;
  actual?: string;
  forecast?: string;
  previous?: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  message: string;
  platform: 'website' | 'youtube' | 'tiktok';
  avatar?: string;
  timestamp: string;
  is_vip?: boolean;
}

export interface VIPUser {
  username: string;
  rank: string;
  is_online: boolean;
}

export interface AdminStats {
  total_users: number;
  total_revenue: number;
  active_subscriptions: number;
  pending_deposits: number;
  tg_coins_distributed: number;
  new_users_today: number;
  revenue_today: number;
  active_ea_servers: number;
}

export type Language = 'en' | 'th' | 'zh' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'ar' | 'pt' | 'ru' | 'id' | 'vi';

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}
