import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../worker/index';
import { b64url } from '../worker/lib/crypto';
import { fromB64url, isPushService } from '../worker/lib/push';
import { makeEnv, newCustomer, newStaff } from './helpers/app';

const realFetch = globalThis.fetch; afterEach(() => { globalThis.fetch = realFetch; });
const te = new TextEncoder(), td = new TextDecoder();

/** A stand-in browser: it owns the keys, so it can open what the server sends, as a real one does. */
async function browser(name: string) {
  const pair = (await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])) as CryptoKeyPair;
  const pub = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey)); const auth = crypto.getRandomValues(new Uint8Array(16));
  const hkdf = async (salt: any, ikm: any, info: any, n: number) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
  return {
    sub: { endpoint: `https://fcm.googleapis.com/fcm/send/${name}`, p256dh: b64url(pub), auth: b64url(auth) },
    async open(body: Uint8Array) {
      const salt = body.slice(0, 16), theirs = body.slice(21, 21 + body[20]), sealed = body.slice(21 + body[20]);
      const shared = await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', theirs, { name: 'ECDH', namedCurve: 'P-256' }, false, []) } as any, pair.privateKey, 256);
      const ikm = await hkdf(auth, shared, new Uint8Array([...te.encode('WebPush: info\0'), ...pub, ...theirs]), 32);
      const key = await crypto.subtle.importKey('raw', await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['decrypt']);
      const plain = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12) }, key, sealed));
      assert.equal(plain.at(-1), 2); return JSON.parse(td.decode(plain.slice(0, -1)));
    },
  };
}
function pushService(status = 201) {
  const got: { url: string; body: Uint8Array; headers: any }[] = [];
  globalThis.fetch = (async (u: any, i: any) => { got.push({ url: String(u), body: new Uint8Array(i.body), headers: i.headers }); return new Response(null, { status }); }) as any;
  return got;
}
async function shop() {
  const env = makeEnv(); const app = createApp(); const admin = await newStaff(app, env, ['root']); const { c } = await newCustomer(app, env, 'Ayesha Noor');
  await admin.put('/api/admin/payment-methods/easypaisa', { enabled: true, accountTitle: 'B', accountNumber: '03000000000', minAmount: 10000, maxAmount: 5_000_000 });
  return { env, app, admin, c };
}

test('a deposit request reaches the desktop, readable only there and signed by the store', async () => {
  const x = await shop(); const b = await browser('one'); const got = pushService();
  const { publicKey } = (await x.admin.get('/api/admin/desktop')).json; assert.equal((await x.admin.get('/api/admin/desktop')).json.publicKey, publicKey, 'one key, kept');
  assert.equal((await x.admin.post('/api/admin/desktop/subscribe', b.sub)).status, 200);
  await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID1234567' });
  assert.equal(got.length, 1); assert.equal(got[0].url, b.sub.endpoint); assert.ok(!td.decode(got[0].body).includes('Ayesha'), 'encrypted on the way');
  const a = await b.open(got[0].body); assert.equal(a.title, 'New deposit to verify'); assert.match(a.body, /Ayesha Noor sent PKR 500/); assert.equal(a.link, '/admin/deposits');
  const [, t, k] = /^vapid t=([^,]+), k=(.+)$/.exec(got[0].headers.Authorization)!; assert.equal(k, publicKey);
  const [h, p, s] = t.split('.'); const claims = JSON.parse(td.decode(fromB64url(p))); assert.equal(claims.aud, 'https://fcm.googleapis.com'); assert.ok(claims.exp > Date.now() / 1000 && claims.exp < Date.now() / 1000 + 86400);
  const vk = await crypto.subtle.importKey('raw', fromB64url(k), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, vk, fromB64url(s), te.encode(`${h}.${p}`)));
  const row = await x.env.DB.prepare('SELECT private_key_encrypted p FROM push_keys').first(); assert.ok(row.p.startsWith('v1.'));
});

test('every order alerts the desktop, also one that delivers itself', async () => {
  const x = await shop(); const b = await browser('two'); await x.admin.post('/api/admin/desktop/subscribe', b.sub);
  const plan = await x.env.DB.prepare("SELECT p.id, p.price FROM product_plans p JOIN products q ON q.id=p.product_id WHERE p.price>0 LIMIT 1").first();
  const me = await x.env.DB.prepare("SELECT id FROM users WHERE name='Ayesha Noor'").first(); await x.env.DB.prepare('UPDATE wallet_accounts SET balance=? WHERE user_id=?').bind(plan.price * 2, me.id).run();
  const got = pushService(); const r = await x.c.post('/api/account/orders', { items: [{ planId: plan.id, input: { account_email: 'me@example.com' } }], idempotencyKey: 'abcdefgh1' });
  assert.equal(r.status, 201, JSON.stringify(r.json)); assert.equal(got.length, 1);
  const a = await b.open(got[0].body); assert.match(a.title, /^New order/); assert.ok(a.body.includes(r.json.orderNo)); assert.equal(a.link, `/admin/orders/${r.json.orderNo}`);
  await x.c.post('/api/account/orders', { items: [{ planId: plan.id, input: { account_email: 'me@example.com' } }], idempotencyKey: 'abcdefgh1' }); assert.equal(got.length, 1, 'a repeated click is one alert');
});

test('customers can’t subscribe, odd addresses are refused, dead browsers are forgotten, and a failure never blocks the customer', async () => {
  const x = await shop(); const b = await browser('three');
  for (const p of ['subscribe', 'unsubscribe', 'test']) assert.equal((await x.c.post(`/api/admin/desktop/${p}`, b.sub)).status, 403);
  for (const bad of ['http://fcm.googleapis.com/x', 'https://evil.example/x', 'https://fcm.googleapis.com.evil.example/x', 'https://fcm.googleapis.com:8443/x', 'nope']) { assert.equal(isPushService(bad), false, bad); assert.equal((await x.admin.post('/api/admin/desktop/subscribe', { ...b.sub, endpoint: bad })).status, 400); }
  await x.admin.post('/api/admin/desktop/subscribe', b.sub); await x.admin.post('/api/admin/desktop/subscribe', b.sub);
  assert.equal((await x.env.DB.prepare('SELECT COUNT(*) n FROM push_subscriptions').first()).n, 1);
  pushService(410); assert.equal((await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID1111111' })).status, 201);
  assert.equal((await x.env.DB.prepare('SELECT COUNT(*) n FROM push_subscriptions').first()).n, 0);
  assert.equal((await x.admin.post('/api/admin/desktop/test', { endpoint: b.sub.endpoint })).status, 400);
  await x.admin.post('/api/admin/desktop/subscribe', b.sub); globalThis.fetch = (async () => { throw new Error('down'); }) as any;
  assert.equal((await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID2222222' })).status, 201);
  await x.env.DB.prepare('DROP TABLE push_subscriptions').run();
  assert.equal((await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID3333333' })).status, 201, 'also before the migration has run');
  assert.ok((await x.env.DB.prepare("SELECT COUNT(*) n FROM notifications WHERE type='admin'").first()).n >= 3);
});

test('the service worker shows the alert, and a click opens the right admin page', async () => {
  const { readFileSync } = await import('node:fs'); const { runInNewContext } = await import('node:vm');
  const on: any = {}, shown: any[] = [], opened: string[] = []; let tabs: any[] = []; const told: any[] = [];
  const self: any = { addEventListener: (n: string, f: any) => { on[n] = f; }, skipWaiting() {}, location: { origin: 'https://bmart.store' }, registration: { showNotification: async (t: string, o: any) => { shown.push([t, o]); } }, clients: { claim() {}, matchAll: async () => tabs, openWindow: async (u: string) => { opened.push(u); } } };
  runInNewContext(readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8'), { self, URL });
  const fire = async (n: string, e: any) => { let p: any; on[n]({ ...e, waitUntil: (x: any) => { p = x; } }); await p; };
  assert.equal(on.fetch, undefined, 'never touches how the store loads');
  tabs = [{ postMessage: (m: any) => told.push(m) }];
  await fire('push', { data: { json: () => ({ title: 'New order', body: 'PKR 500', link: '/admin/orders/NX1', tag: 'order-1' }) } });
  assert.equal(shown[0][0], 'New order'); assert.equal(shown[0][1].body, 'PKR 500'); assert.equal(shown[0][1].renotify, true); assert.equal(told[0].alert.title, 'New order'); tabs = [];
  await fire('push', { data: null }); assert.equal(shown[1][0], 'B-MART admin'); assert.equal(shown[1][1].renotify, false);
  const click = (link: string) => fire('notificationclick', { notification: { close() {}, data: { link } } });
  await click('/admin/orders/NX1'); assert.deepEqual(opened, ['https://bmart.store/admin/orders/NX1']);
  const went: string[] = []; tabs = [{ url: 'https://bmart.store/admin', focus: async () => {}, navigate: async (u: string) => { went.push(u); } }];
  await click('/admin/deposits'); assert.deepEqual(went, ['https://bmart.store/admin/deposits']); await click('https://evil.example/'); assert.equal(opened.length, 1);
});

test('an open admin tab gets each new alert once', async () => {
  const x = await shop(); const first = (await x.admin.get('/api/admin/desktop/new')).json; assert.deepEqual(first.items, []);
  await new Promise((r) => setTimeout(r, 5));
  await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID1234567' });
  const second = (await x.admin.get(`/api/admin/desktop/new?after=${first.after}`)).json; assert.equal(second.items.length, 1); assert.equal(second.items[0].title, 'New deposit to verify');
  assert.equal((await x.admin.get(`/api/admin/desktop/new?after=${second.after}`)).json.items.length, 0);
  assert.equal((await x.c.get('/api/admin/desktop/new')).status, 403);
});
