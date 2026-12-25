import type { Env } from '../types';
import { uid } from './crypto';
import { pushStaff } from './push';

export function notifyStmt(env: Env, userId: string, type: string, title: string, body = '', link: string | null = null) {
  return env.DB.prepare('INSERT INTO notifications(id,user_id,type,title,body,link) VALUES(?,?,?,?,?,?)').bind(uid(), userId, type, title, body, link);
}
export async function notify(env: Env, userId: string, type: string, title: string, body = '', link: string | null = null) {
  await notifyStmt(env, userId, type, title, body, link).run();
}

export function auditStmt(env: Env, actorId: string | null, action: string, entityType: string | null, entityId: string | null, details: unknown = {}, ip: string | null = null) {
  return env.DB.prepare('INSERT INTO admin_audit_logs(id,actor_id,action,entity_type,entity_id,details,ip) VALUES(?,?,?,?,?,?,?)')
    .bind(uid(), actorId, action, entityType, entityId, JSON.stringify(details ?? {}), ip);
}
export async function audit(env: Env, actorId: string | null, action: string, entityType: string | null = null, entityId: string | null = null, details: unknown = {}, ip: string | null = null) {
  await auditStmt(env, actorId, action, entityType, entityId, details, ip).run();
}

/**
 * Email adapter. Always writes the outbox row; sends through Resend only when EMAIL_API_KEY is set.
 * Without a key the message is stored as 'skipped' (visible in the admin Settings > Email log).
 */
export async function sendEmail(env: Env, to: string, subject: string, body: string): Promise<'sent' | 'skipped' | 'failed'> {
  const id = uid();
  let status: 'sent' | 'skipped' | 'failed' = 'skipped'; let error: string | null = null;
  if (env.EMAIL_API_KEY && env.EMAIL_FROM) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST', headers: { Authorization: `Bearer ${env.EMAIL_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, text: body }),
      });
      if (r.ok) status = 'sent'; else { status = 'failed'; error = `HTTP ${r.status}`; }
    } catch (e) { status = 'failed'; error = String((e as Error).message).slice(0, 200); }
  }
  await env.DB.prepare('INSERT INTO email_outbox(id,to_email,subject,body,status,error) VALUES(?,?,?,?,?,?)').bind(id, to, subject, body, status, error).run();
  return status;
}

export async function getSettings(env: Env): Promise<Record<string, string>> {
  const r = await env.DB.prepare('SELECT key,value FROM site_settings').all<{ key: string; value: string }>();
  return Object.fromEntries(r.results.map((x) => [x.key, x.value]));
}

/** Public brand name: Admin → Settings "brand_name", falling back to the SITE_NAME var. */
export async function brandName(env: Env): Promise<string> { return (await getSettings(env)).brand_name?.trim() || env.SITE_NAME; }

/** Email a customer by user id (best effort; never throws). Never put credentials or keys in the body. */
export async function emailUser(env: Env, userId: string, subject: string, text: string): Promise<void> {
  try {
    const u = await env.DB.prepare('SELECT email,name FROM users WHERE id=?').bind(userId).first<{ email: string; name: string }>();
    if (!u) return;
    await sendEmail(env, u.email, subject, `Hi ${u.name.split(' ')[0]},\n\n${text}\n\n${await brandName(env)}`);
  } catch (e) { console.error('emailUser failed', e); }
}

/**
 * Tell the team something needs a quick reaction (new deposit, order waiting for delivery).
 * Sends to Telegram when TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID are set, emails "alert_email" (or the support email),
 * shows it on staff desktops that turned alerts on, and drops an in-app notification for every active staff account.
 * Alerts with the same tag replace each other on the desktop. Best effort: never throws.
 */
export async function alertStaff(env: Env, title: string, text: string, link = '/admin', tag?: string): Promise<void> {
  try {
    const s = await getSettings(env);
    const url = `${env.SITE_URL}${link}`;
    const jobs: Promise<unknown>[] = [
      env.DB.prepare(`INSERT INTO notifications(id,user_id,type,title,body,link) SELECT lower(hex(randomblob(16))), id, 'admin', ?, ?, ? FROM users WHERE is_staff=1 AND status='active'`).bind(title, text, link).run(),
      pushStaff(env, { title, body: text, link, tag }),
    ];
    const token = env.TELEGRAM_BOT_TOKEN, chat = env.TELEGRAM_CHAT_ID;
    if (token && chat) {
      jobs.push(fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(4000),
        body: JSON.stringify({ chat_id: chat, text: `${title}\n${text}\n${url}`, disable_web_page_preview: true }),
      }));
    }
    const to = (s.alert_email || s.support_email || '').trim();
    if (to && env.EMAIL_API_KEY) jobs.push(sendEmail(env, to, title, `${text}\n\n${url}`));
    const r = await Promise.allSettled(jobs);
    for (const x of r) if (x.status === 'rejected') console.error('alertStaff part failed', x.reason);
  } catch (e) { console.error('alertStaff failed', e); }
}
