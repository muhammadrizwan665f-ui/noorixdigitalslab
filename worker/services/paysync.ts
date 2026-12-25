import type { AuthUser, Env } from '../types';
import { uid } from '../lib/crypto';
import { AppError, bad, conflict } from '../lib/http';
import { alertStaff, auditStmt, emailUser, getSettings, notifyStmt } from '../lib/notify';
import { approveDeposit } from './wallet';
import { NOW } from './sql';

/**
 * PaySync (optional): online checkout for wallet deposits.
 * A PaySync deposit is an ordinary row in `deposits` whose payment_reference is the PaySync payment id ("pay_...") and whose
 * sender_name is "PaySync". The wallet is only ever credited by a signed "payment.verified" webhook, through approveDeposit().
 * Needs the secrets PAYSYNC_URL, PAYSYNC_KEY and PAYSYNC_WEBHOOK_SECRET; without them nothing changes for customers.
 */
export const PAYSYNC = 'PaySync';
const SUPPORTED = ['easypaisa', 'jazzcash'];   // the same codes on both sides
export type PaysyncMode = 'off' | 'staff' | 'everyone';
const PENDING_MINUTES = 30;
const STAFF_TEST_MIN = 1000;   // staff may test with PKR 10

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
export function paysyncConfig(env: Env) {
  const url = text(env.PAYSYNC_URL).replace(/\/+$/, ''), key = text(env.PAYSYNC_KEY);
  // PaySync has one secret for test events and one for live events. Both can be saved here, separated by a comma.
  const secrets = text(env.PAYSYNC_WEBHOOK_SECRET).split(/[\s,]+/).filter((x) => x.startsWith('whsec_'));
  const urlOk = /^https:\/\/[^\s/]+$/.test(url) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url);
  const environment = key.startsWith('ps_live_') ? 'live' : key.startsWith('ps_test_') ? 'test' : null;
  return { url, key, secrets, environment, ready: urlOk && !!environment && secrets.length > 0, missing: [!urlOk && 'PAYSYNC_URL', !environment && 'PAYSYNC_KEY', !secrets.length && 'PAYSYNC_WEBHOOK_SECRET'].filter(Boolean) as string[] };
}

/** Method codes this visitor can pay online with. A test key never reaches customers. */
export function onlineMethods(env: Env, s: Record<string, string>, user: AuthUser | null): Set<string> {
  const cfg = paysyncConfig(env); const mode = (s.paysync_mode ?? 'off') as PaysyncMode;
  if (!cfg.ready || !user) return new Set();
  if (!(mode === 'everyone' && cfg.environment === 'live') && !((mode === 'staff' || mode === 'everyone') && user.is_staff)) return new Set();
  return new Set((s.paysync_methods ?? '').split(',').filter((m) => SUPPORTED.includes(m)));
}
export const onlineMin = (s: Record<string, string>, user: AuthUser | null, min: number) => (s.paysync_mode === 'staff' && user?.is_staff ? Math.min(min, STAFF_TEST_MIN) : min);

class PaysyncError extends Error { constructor(message: string, public code: string) { super(message); } }
/** Creating a payment is safe to repeat: the same order id always returns the same payment. */
async function call(env: Env, method: string, path: string, data?: unknown): Promise<any> {
  const cfg = paysyncConfig(env);
  for (let attempt = 0; ; attempt++) {
    let res: Response | null = null;
    try {
      res = await fetch(`${cfg.url}/api/v1${path}`, { method, signal: AbortSignal.timeout(10_000), body: data ? JSON.stringify(data) : undefined,
        headers: { authorization: `Bearer ${cfg.key}`, ...(data ? { 'content-type': 'application/json' } : {}) } });
    } catch { /* unreachable: retried below */ }
    if ((!res || res.status >= 500) && attempt < 1) { await new Promise((r) => setTimeout(r, 400)); continue; }
    if (!res) throw new PaysyncError('PaySync could not be reached. Check PAYSYNC_URL.', 'unreachable');
    const j: any = await res.json().catch(() => null);
    if (!res.ok || !j?.success) throw new PaysyncError(j?.error?.message ?? `PaySync answered with HTTP ${res.status}.`, j?.error?.code ?? 'bad_answer');
    return j;
  }
}

/** Used by the admin screen: is the key right, and which receiving accounts does PaySync have for this website? */
export async function checkConnection(env: Env): Promise<{ methods: string[] }> {
  try { return { methods: ((await call(env, 'GET', '/payment-methods')).data as any[]).map((m) => String(m.payment_method)).filter((m) => SUPPORTED.includes(m)) }; }
  catch (e) { if (e instanceof PaysyncError) throw bad(e.message, 'paysync'); throw e; }
}

export const checkoutUrl = (env: Env, reference: string) => `${paysyncConfig(env).url}/pay/${encodeURIComponent(reference)}`;

export async function startPayment(env: Env, user: AuthUser, methodCode: string, amount: number): Promise<{ id: string; checkoutUrl: string; created: boolean }> {
  const s = await getSettings(env);
  if (!onlineMethods(env, s, user).has(methodCode)) throw bad('Online payment is not available for this method');
  const m = await env.DB.prepare('SELECT * FROM payment_methods WHERE code=?').bind(methodCode).first<any>();
  if (!m || !m.enabled || m.type !== 'manual') throw bad('That payment method is not available');
  const min = onlineMin(s, user, m.min_amount);
  if (amount < min || amount > m.max_amount) throw bad(`Amount must be between PKR ${min / 100} and PKR ${m.max_amount / 100}`);

  // Pressing the button twice must not create two look-alike payments: carry on with the one that is still open.
  const open = await env.DB.prepare(
    `SELECT id,payment_reference FROM deposits WHERE user_id=? AND method_code=? AND amount=? AND status='pending' AND sender_name=? AND payment_reference IS NOT NULL
       AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ','now','-${PENDING_MINUTES - 5} minutes') ORDER BY created_at DESC LIMIT 1`).bind(user.id, methodCode, amount, PAYSYNC).first<any>();
  if (open) return { id: open.id, checkoutUrl: checkoutUrl(env, open.payment_reference), created: false };

  const id = uid();
  await env.DB.prepare('INSERT INTO deposits(id,user_id,method_code,amount,sender_name) VALUES(?,?,?,?,?)').bind(id, user.id, methodCode, amount, PAYSYNC).run();
  try {
    const p = await call(env, 'POST', '/payment-requests', {
      merchant_order_id: id, customer_id: user.id, amount: (amount / 100).toFixed(2), currency: 'PKR', payment_method: methodCode, purpose: 'wallet',
      description: 'Wallet top-up', return_url: `${env.SITE_URL}/dashboard/wallet`, expires_in_minutes: PENDING_MINUTES,
    });
    if (!/^pay_[\w-]+$/.test(String(p.payment_id))) throw new PaysyncError('PaySync sent an unexpected answer.', 'bad_answer');
    // Saved now, not on the first webhook, so the customer sees this deposit (and can continue it) straight away.
    await env.DB.prepare('UPDATE deposits SET payment_reference=? WHERE id=?').bind(p.payment_id, id).run();
    return { id, checkoutUrl: checkoutUrl(env, p.payment_id), created: true };
  } catch (e) {
    await env.DB.prepare(`UPDATE deposits SET status='rejected', review_note='The payment page could not be opened', reviewed_at=${NOW} WHERE id=? AND status='pending'`).bind(id).run();
    if (!(e instanceof PaysyncError)) throw e;
    console.error('PaySync payment could not be created:', e.code, e.message);
    throw new AppError(502, 'paysync_unavailable', 'Online payment is not available right now. Please send the payment yourself and enter the transaction ID.');
  }
}

const enc = new TextEncoder();
export async function verifySignature(raw: string, header: string | undefined, secret: string, now = Date.now()): Promise<boolean> {
  const m = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(header ?? '');
  if (!m || Math.abs(now / 1000 - Number(m[1])) > 300) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  // crypto.subtle.verify compares in constant time.
  return crypto.subtle.verify('HMAC', key, Uint8Array.from(m[2].match(/../g)!, (h) => parseInt(h, 16)), enc.encode(`${m[1]}.${raw}`));
}

const CLOSED: Record<string, string> = {
  'payment.expired': 'No payment was received in time', 'payment.cancelled': 'The payment was cancelled', 'payment.rejected': 'The payment could not be confirmed',
};
/** What counts as a real confirmation. Kept in sender_account so staff can see how each payment was confirmed. */
const CONFIRMED_BY = ['official', 'manual', 'notification'];

/** Handles a webhook whose signature was already checked. Safe to receive any number of times and in any order. */
export async function handleWebhook(env: Env, e: any): Promise<{ credited: boolean; fulfilled?: boolean; note?: string }> {
  const type = String(e?.event ?? ''), eventId = String(e?.event_id ?? '');
  if (!type || !eventId) throw bad('Not a PaySync event');
  const first = (await env.DB.prepare("INSERT OR IGNORE INTO payment_events(id,provider,event_id,payload,signature_valid,status) VALUES(?,'paysync',?,?,1,'received')")
    .bind(uid(), eventId, JSON.stringify(e)).run()).meta.changes > 0;
  const done = async (credited: boolean, note?: string) => {
    await env.DB.prepare("UPDATE payment_events SET status=? WHERE provider='paysync' AND event_id=?").bind(credited ? 'credited' : note ? 'ignored' : 'processed', eventId).run();
    return { credited, ...(note ? { note } : {}) };
  };
  if (type === 'webhook.test') return done(false);
  // Test events never touch money. "fulfilled" tells PaySync that the test arrived and was handled, which it needs before live payments can be turned on.
  const testHandled = async () => ({ ...(await done(false, 'test payment, no money added')), fulfilled: true });

  const d = await env.DB.prepare('SELECT d.*,u.name FROM deposits d JOIN users u ON u.id=d.user_id WHERE d.id=? AND d.sender_name=?').bind(String(e.merchant_order_id ?? ''), PAYSYNC).first<any>();
  if (!d) return e.environment === 'test' && type === 'payment.verified' ? testHandled() : done(false, 'unknown deposit');
  const who = `${d.name}, PKR ${d.amount / 100}`;
  const same = e.amount_minor === d.amount && e.currency === 'PKR' && e.customer_id === d.user_id && e.payment_method === d.method_code && (!d.payment_reference || d.payment_reference === e.payment_id);
  if (!same) {
    if (first) await alertStaff(env, 'PaySync event does not match its deposit', `${who}: ${type} was ignored because its details are different.`, '/admin/deposits');
    return done(false, 'details do not match');
  }

  if (type === 'payment.verified') {
    if (d.status === 'approved') return done(true);
    // Only real, live payments become wallet money. Everything on a test key is labelled and never credited.
    if (e.environment !== 'live' || !CONFIRMED_BY.includes(e.verification_method)) {
      await env.DB.batch([
        env.DB.prepare(`UPDATE deposits SET status='rejected', payment_reference=?, review_note='TEST payment received. The connection works; no money was added.', reviewed_at=${NOW} WHERE id=? AND reviewed_by IS NULL AND status<>'approved'`).bind(e.payment_id, d.id),
        ...(first ? [notifyStmt(env, d.user_id, 'deposit', 'Test payment received', 'The PaySync connection works. No money was added because this was a test.', '/dashboard/wallet')] : []),
      ]);
      return e.environment === 'test' ? testHandled() : done(false, 'not a real confirmation');
    }
    if (d.status === 'rejected' && d.reviewed_by) {
      if (first) await alertStaff(env, 'Payment confirmed for a rejected deposit', `${who}: PaySync confirmed this payment, but the deposit was already rejected here. Check it and adjust the wallet if needed.`, '/admin/deposits');
      return done(false, 'already rejected by staff');
    }
    // A payment that arrived late: the deposit was closed automatically, never by a person, so it can be opened again.
    await env.DB.prepare("UPDATE deposits SET status='pending', payment_reference=?, sender_account=?, review_note=NULL, reviewed_at=NULL WHERE id=? AND status<>'approved' AND reviewed_by IS NULL").bind(e.payment_id, e.verification_method, d.id).run();
    try { await approveDeposit(env, d.id, null, null, 'Payment confirmed'); }
    catch (x) {
      if (!(x instanceof AppError) || x.code !== 'already_reviewed') throw x;
      const now = await env.DB.prepare('SELECT status FROM deposits WHERE id=?').bind(d.id).first<any>();
      if (now?.status !== 'approved') throw conflict('The deposit changed while it was being credited. Send the event again.');
    }
    await alertStaff(env, 'Auto Payment received', `${who} was added to the wallet.`, '/admin/deposits', `deposit-${d.id}`);
    return done(true);
  }

  if (type === 'payment.review_required') {
    if (first && d.status !== 'approved') {
      await env.DB.prepare("UPDATE deposits SET review_note='We are checking this payment' WHERE id=? AND status='pending'").bind(d.id).run();
      await alertStaff(env, 'PaySync payment needs your check', `${who}: open PaySync > Reconciliation to approve or reject it.`, '/admin/deposits', `deposit-${d.id}`);
    }
  } else if (CLOSED[type]) {
    const r = await env.DB.prepare(`UPDATE deposits SET status='rejected', review_note=?, reviewed_at=${NOW} WHERE id=? AND status='pending'`).bind(CLOSED[type], d.id).run();
    if (r.meta.changes && type === 'payment.rejected') {
      await env.DB.batch([notifyStmt(env, d.user_id, 'deposit', 'Deposit not confirmed', 'Your payment could not be confirmed. Contact us on WhatsApp if you sent the money.', '/dashboard/wallet'), auditStmt(env, null, 'deposit.reject', 'deposit', d.id, { by: 'paysync' })]);
      await emailUser(env, d.user_id, 'Your deposit could not be verified', 'We could not confirm your payment.\n\nIf you sent the money, message us on WhatsApp with your transaction ID.');
    }
  } else if (type === 'payment.refunded' && first) {
    await alertStaff(env, 'PaySync payment marked as refunded', `${who}: the wallet was not changed. Adjust it yourself if the money was sent back.`, '/admin/deposits');
  }
  return done(false);
}
