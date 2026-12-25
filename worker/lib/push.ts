import type { Env } from '../types';
import { b64url, decryptSecret, encryptSecret, uid, unb64 } from './crypto';

/**
 * Web Push for staff desktops: works while the browser is running, even with the admin tab closed.
 * Messages are encrypted for the one browser that subscribed (RFC 8291) and signed with this store's own key (RFC 8292),
 * which is made on first use and kept encrypted in D1.
 */
export interface Alert { title: string; body: string; link: string; tag?: string }
interface Subscription { id: string; endpoint: string; p256dh: string; auth: string }
const enc = new TextEncoder();
const EC = { name: 'ECDH', namedCurve: 'P-256' } as const;
export const fromB64url = (s: string) => unb64(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '='));
const join = (...parts: Uint8Array[]) => { const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let i = 0; for (const p of parts) { out.set(p, i); i += p.length; } return out; };

/** Only the browser makers' own push services: a subscription is an address this server will call. */
export function isPushService(endpoint: string): boolean {
  try {
    const u = new URL(endpoint);
    return u.protocol === 'https:' && !u.port && /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com)$/.test(u.hostname);
  } catch { return false; }
}

async function keys(env: Env): Promise<{ publicKey: string; jwk: JsonWebKey }> {
  const read = () => env.DB.prepare('SELECT public_key,private_key_encrypted FROM push_keys WHERE id=1').first<{ public_key: string; private_key_encrypted: string }>();
  let row = await read();
  if (!row) {
    const pair = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
    const pub = b64url(new Uint8Array((await crypto.subtle.exportKey('raw', pair.publicKey)) as ArrayBuffer));
    const priv = await encryptSecret(env.ENCRYPTION_KEY, JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey)));
    await env.DB.prepare('INSERT OR IGNORE INTO push_keys(id,public_key,private_key_encrypted) VALUES(1,?,?)').bind(pub, priv).run();
    row = (await read())!;
  }
  return { publicKey: row.public_key, jwk: JSON.parse(await decryptSecret(env.ENCRYPTION_KEY, row.private_key_encrypted)) };
}
export const publicKey = async (env: Env) => (await keys(env)).publicKey;

async function hkdf(salt: Uint8Array, secret: Uint8Array, info: Uint8Array, bytes: number) {
  const k = await crypto.subtle.importKey('raw', secret as BufferSource, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: salt as BufferSource, info: info as BufferSource }, k, bytes * 8));
}
export async function encryptPayload(p256dh: string, auth: string, text: string): Promise<Uint8Array> {
  const theirs = fromB64url(p256dh); const salt = crypto.getRandomValues(new Uint8Array(16));
  const mine = (await crypto.subtle.generateKey(EC, true, ['deriveBits'])) as CryptoKeyPair;
  const minePub = new Uint8Array((await crypto.subtle.exportKey('raw', mine.publicKey)) as ArrayBuffer);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', theirs as BufferSource, EC, false, []) } as any, mine.privateKey, 256));
  const ikm = await hkdf(fromB64url(auth), shared, join(enc.encode('WebPush: info\0'), theirs, minePub), 32);
  const key = await crypto.subtle.importKey('raw', (await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16)) as BufferSource, 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as BufferSource }, key, join(enc.encode(text), new Uint8Array([2])) as BufferSource));
  return join(salt, new Uint8Array([0, 0, 16, 0, 65]), minePub, sealed); // record size 4096, key length 65
}

async function send(env: Env, k: { publicKey: string; jwk: JsonWebKey }, s: Subscription, alert: Alert): Promise<number> {
  const part = (o: unknown) => b64url(enc.encode(JSON.stringify(o)));
  const unsigned = `${part({ typ: 'JWT', alg: 'ES256' })}.${part({ aud: new URL(s.endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.SITE_URL })}`;
  const signer = await crypto.subtle.importKey('jwk', k.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = b64url(new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, signer, enc.encode(unsigned))));
  const r = await fetch(s.endpoint, {
    method: 'POST', signal: AbortSignal.timeout(8000), body: (await encryptPayload(s.p256dh, s.auth, JSON.stringify({ ...alert, body: alert.body.slice(0, 300) }))) as BodyInit,
    headers: { Authorization: `vapid t=${unsigned}.${sig}, k=${k.publicKey}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'high' },
  });
  // The browser removed the permission or was reinstalled.
  if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM push_subscriptions WHERE id=?').bind(s.id).run();
  else if (!r.ok) console.error('Push service answered', r.status, (await r.text()).slice(0, 200));
  return r.status;
}

/** Sends to every active staff member's desktops, or to one browser. Returns how many push services accepted it. */
export async function pushStaff(env: Env, alert: Alert, onlyEndpoint?: string): Promise<number> {
  const { results } = await env.DB.prepare(
    `SELECT p.id,p.endpoint,p.p256dh,p.auth FROM push_subscriptions p JOIN users u ON u.id=p.user_id WHERE u.is_staff=1 AND u.status='active' AND (?1 IS NULL OR p.endpoint=?1) LIMIT 40`).bind(onlyEndpoint ?? null).all<Subscription>();
  if (!results.length) return 0;
  const k = await keys(env);
  const done = await Promise.allSettled(results.map((s) => send(env, k, s, alert)));
  for (const d of done) if (d.status === 'rejected') console.error('Push failed', d.reason);
  return done.filter((d) => d.status === 'fulfilled' && d.value >= 200 && d.value < 300).length;
}

export async function subscribe(env: Env, userId: string, s: { endpoint: string; p256dh: string; auth: string; device: string }): Promise<void> {
  await env.DB.prepare(`INSERT INTO push_subscriptions(id,user_id,endpoint,p256dh,auth,device) VALUES(?,?,?,?,?,?)
    ON CONFLICT(endpoint) DO UPDATE SET user_id=excluded.user_id, p256dh=excluded.p256dh, auth=excluded.auth, device=excluded.device`).bind(uid(), userId, s.endpoint, s.p256dh, s.auth, s.device).run();
}
