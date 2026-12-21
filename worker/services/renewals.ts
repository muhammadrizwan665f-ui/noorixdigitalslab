import type { Env } from '../types';
import { emailUser, notifyStmt } from '../lib/notify';
import { NOW } from './sql';

/**
 * Length of a plan in days, read from texts such as "1 Month", "30 Days", "[PRO LITE - 1 YEAR]" or "Netflix Monthly".
 * Tries each text in order; returns null when none says how long it lasts (lifetime, credits, services) so no reminder is sent.
 */
export function parseDurationDays(...texts: (string | null | undefined)[]): number | null {
  for (const raw of texts) {
    const t = (raw ?? '').toLowerCase();
    if (!t) continue;
    if (/lifetime|life-time/.test(t)) return null;   // never expires, nothing to renew
    const m = t.match(/(\d+(?:\.\d+)?)\s*[- ]?\s*(day|days|d|week|weeks|wk|wks|month|months|mo|mos|year|years|yr|yrs)\b/);
    if (m) {
      const n = Number(m[1]); const u = m[2];
      const days = /^d/.test(u) ? n : /^w/.test(u) ? n * 7 : /^m/.test(u) ? Math.round(n * 30.4) : Math.round(n * 365);
      if (days >= 1 && days <= 1500) return days;
    }
    if (/\b(daily)\b/.test(t)) return 1;
    if (/\b(weekly)\b/.test(t)) return 7;
    if (/\b(monthly|month)\b/.test(t)) return 30;
    if (/\b(yearly|annual|year)\b/.test(t)) return 365;
  }
  return null;
}

/** Not renewed yet: no later processing/completed order of the same plan by the same customer. */
const NOT_RENEWED = `NOT EXISTS (SELECT 1 FROM order_items j JOIN orders o2 ON o2.id=j.order_id
  WHERE o2.user_id=o.user_id AND j.plan_id=i.plan_id AND j.status IN ('processing','completed') AND j.created_at > i.created_at)`;

/** Items the customer may want to renew: expiring within 14 days or expired within the last 30. */
export async function listRenewals(env: Env, userId: string) {
  const r = await env.DB.prepare(
    `SELECT i.id, o.order_no, i.product_name, i.plan_name, i.expires_at, p.slug, i.paid,
            (SELECT price FROM product_plans pl WHERE pl.id=i.plan_id AND pl.status='active') current_price
     FROM order_items i JOIN orders o ON o.id=i.order_id JOIN products p ON p.id=i.product_id
     WHERE o.user_id=? AND i.status='completed' AND i.expires_at IS NOT NULL
       AND i.expires_at < strftime('%Y-%m-%dT%H:%M:%fZ','now','+14 days') AND i.expires_at > strftime('%Y-%m-%dT%H:%M:%fZ','now','-30 days')
       AND ${NOT_RENEWED}
     ORDER BY i.expires_at LIMIT 20`).bind(userId).all<any>();
  return r.results.map((x) => ({ itemId: x.id, orderNo: x.order_no, productName: x.product_name, planName: x.plan_name, expiresAt: x.expires_at, slug: x.slug, price: x.current_price, canRenew: x.current_price != null }));
}

/** Cron: one reminder (in-app + email) per item, 3 days before it expires. */
export async function sendRenewalReminders(env: Env): Promise<number> {
  const due = (await env.DB.prepare(
    `SELECT i.id, i.product_name, i.plan_name, i.expires_at, o.user_id, o.order_no
     FROM order_items i JOIN orders o ON o.id=i.order_id
     WHERE i.status='completed' AND i.renewal_reminded_at IS NULL AND i.expires_at IS NOT NULL
       AND i.expires_at > strftime('%Y-%m-%dT%H:%M:%fZ','now') AND i.expires_at <= strftime('%Y-%m-%dT%H:%M:%fZ','now','+3 days')
       AND ${NOT_RENEWED}
     LIMIT 100`).all<any>()).results;
  for (const it of due) {
    const when = new Date(it.expires_at).toLocaleDateString('en-GB', { timeZone: 'Asia/Karachi', day: '2-digit', month: 'short' });
    const [r] = await env.DB.batch([
      env.DB.prepare(`UPDATE order_items SET renewal_reminded_at=${NOW} WHERE id=? AND renewal_reminded_at IS NULL`).bind(it.id),
      notifyStmt(env, it.user_id, 'renewal', `${it.product_name} expires on ${when}`, `Renew ${it.product_name} (${it.plan_name}) in one click so you do not lose access.`, `/dashboard/orders/${it.order_no}`),
    ]);
    if ((r as any).meta.changes) await emailUser(env, it.user_id, `${it.product_name} expires on ${when}`, `Your ${it.product_name} (${it.plan_name}) expires on ${when}.\n\nRenew it in one click from My Orders: ${env.SITE_URL}/dashboard/orders/${it.order_no}`);
  }
  return due.length;
}
