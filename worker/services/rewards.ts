import type { Env } from '../types';
import { randomCode } from '../lib/crypto';
import { balanceDeltaStmt, ledgerAfterUpdateStmt } from './wallet';

/** A non-negative number from a settings value (PKR or %), or the default. */
export const settingNum = (s: Record<string, string>, k: string, d = 0): number => { const n = Number(s[k]); return Number.isFinite(n) && n >= 0 ? n : d; };

/** Top-up bonus for a deposit of `amount` paisa. Tier 2 wins over tier 1. Returns 0 when the feature is off. */
export function computeBonus(s: Record<string, string>, amount: number): { bonus: number; pct: number } {
  if (s.bonus_enabled !== '1') return { bonus: 0, pct: 0 };
  const tiers = [
    { min: settingNum(s, 'bonus_t1_min') * 100, pct: Math.min(settingNum(s, 'bonus_t1_pct'), 50) },
    { min: settingNum(s, 'bonus_t2_min') * 100, pct: Math.min(settingNum(s, 'bonus_t2_pct'), 50) },
  ].filter((t) => t.pct > 0).sort((a, b) => b.min - a.min);
  const t = tiers.find((x) => amount >= x.min);
  return t ? { bonus: Math.floor((amount * t.pct) / 100), pct: t.pct } : { bonus: 0, pct: 0 };
}

export interface ReferralPayout { referrerId: string; referrer: number; newUser: number }

/**
 * Referral reward for this deposit, or null. Paid once per referred customer, on their FIRST approved deposit
 * of at least referral_min_deposit (an admin has checked the payment by then, which is what stops fake sign-ups).
 */
export async function referralPayout(env: Env, s: Record<string, string>, d: { id: string; user_id: string; amount: number }): Promise<ReferralPayout | null> {
  if (s.referral_enabled !== '1') return null;
  const referrer = Math.round(settingNum(s, 'referral_reward_referrer') * 100), newUser = Math.round(settingNum(s, 'referral_reward_new_user') * 100);
  if (referrer <= 0 && newUser <= 0) return null;
  if (d.amount < Math.round(settingNum(s, 'referral_min_deposit', 500) * 100)) return null;
  const u = await env.DB.prepare('SELECT referred_by FROM users WHERE id=?').bind(d.user_id).first<{ referred_by: string | null }>();
  if (!u?.referred_by || u.referred_by === d.user_id) return null;
  const r = await env.DB.prepare("SELECT id FROM users WHERE id=? AND status='active' AND is_staff=0").bind(u.referred_by).first<{ id: string }>();
  if (!r) return null;
  const prior = await env.DB.prepare("SELECT COUNT(*) n FROM deposits WHERE user_id=? AND status='approved' AND id<>?").bind(d.user_id, d.id).first<{ n: number }>();
  if ((prior?.n ?? 0) > 0) return null;
  return { referrerId: r.id, referrer, newUser };
}

/** Ledger statements that credit a wallet with a reward. Must run AFTER the wallet row is updated in the same batch. */
export function rewardStatements(env: Env, userId: string, amount: number, refType: string, refId: string, note: string, by: string | null) {
  return [balanceDeltaStmt(env, userId, amount), ledgerAfterUpdateStmt(env, { userId, kind: 'adjustment', amount, refType, refId, note, by })];
}

/** The customer's own referral code (created on first use). */
export async function ensureReferralCode(env: Env, userId: string): Promise<string> {
  const cur = await env.DB.prepare('SELECT referral_code FROM users WHERE id=?').bind(userId).first<{ referral_code: string | null }>();
  if (cur?.referral_code) return cur.referral_code;
  for (let i = 0; i < 6; i++) {
    const code = randomCode(7);
    try {
      await env.DB.prepare('UPDATE users SET referral_code=? WHERE id=? AND referral_code IS NULL').bind(code, userId).run();
      const now = await env.DB.prepare('SELECT referral_code FROM users WHERE id=?').bind(userId).first<{ referral_code: string | null }>();
      if (now?.referral_code) return now.referral_code;
    } catch (e) { if (!String((e as Error).message).includes('UNIQUE')) throw e; }
  }
  throw new Error('could not allocate a referral code');
}

export async function referralStats(env: Env, userId: string) {
  const [joined, paid] = await Promise.all([
    env.DB.prepare('SELECT COUNT(*) n FROM users WHERE referred_by=?').bind(userId).first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) n, COALESCE(SUM(amount),0) total FROM wallet_transactions WHERE user_id=? AND reference_type='referral_reward'").bind(userId).first<{ n: number; total: number }>(),
  ]);
  return { joined: joined?.n ?? 0, rewarded: paid?.n ?? 0, earned: paid?.total ?? 0 };
}
