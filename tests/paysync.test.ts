import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { createApp } from '../worker/index';
import { Client, makeEnv, newCustomer, newStaff } from './helpers/app';

const SECRET = 'whsec_test_secret';
const LIVE = { PAYSYNC_URL: 'https://pay.example', PAYSYNC_KEY: 'ps_live_abc', PAYSYNC_WEBHOOK_SECRET: SECRET };
const realFetch = globalThis.fetch; afterEach(() => { globalThis.fetch = realFetch; });

/** Stands in for the PaySync API. The real gateway is used in the end-to-end check, not here. */
function gateway(o: { methods?: string[]; fail?: boolean } = {}) {
  const calls: any[] = []; let n = 0;
  globalThis.fetch = (async (url: any, init: any) => {
    const u = String(url); if (!u.startsWith('https://pay.example/')) throw new Error('unexpected fetch ' + u);
    calls.push({ url: u, body: init.body ? JSON.parse(init.body) : null, auth: init.headers.authorization });
    if (u.endsWith('/payment-methods')) return Response.json({ success: true, data: (o.methods ?? ['easypaisa', 'jazzcash', 'bank']).map((payment_method) => ({ payment_method })) });
    if (o.fail) return Response.json({ success: false, error: { code: 'live_not_active', message: 'secret detail' } }, { status: 403 });
    return Response.json({ success: true, payment_id: `pay_${++n}`, checkout_url: `https://pay.example/pay/pay_${n}` }, { status: 201 });
  }) as any;
  return calls;
}
async function setup(extra: Record<string, unknown> = LIVE, mode = 'everyone', o = {}) {
  const env = makeEnv(extra); const app = createApp(); const calls = gateway(o); const admin = await newStaff(app, env, ['root']);
  for (const code of ['easypaisa', 'jazzcash']) await admin.put(`/api/admin/payment-methods/${code}`, { enabled: true, accountTitle: 'B-MART', accountNumber: '03000000000', minAmount: 10000, maxAmount: 5_000_000 });
  const set = await admin.put('/api/admin/paysync', { mode });
  const { c, id } = await newCustomer(app, env);
  let seq = 0;
  const event = (d: any, over: any = {}) => ({ event_id: `evt_${++seq}`, event: 'payment.verified', payment_id: d.ref, merchant_order_id: d.id, customer_id: id, amount: 500, amount_minor: 50000, currency: 'PKR', payment_method: 'easypaisa', environment: 'live', verification_method: 'manual', ...over });
  const send = async (e: any, opt: { secret?: string; t?: number; raw?: string; header?: string } = {}) => {
    const raw = opt.raw ?? JSON.stringify(e); const t = opt.t ?? Math.floor(Date.now() / 1000);
    const sig = opt.header ?? `t=${t},v1=${createHmac('sha256', opt.secret ?? SECRET).update(`${t}.${JSON.stringify(e)}`).digest('hex')}`;
    const r = await app.fetch(new Request('http://localhost/api/payments/callback/paysync', { method: 'POST', headers: { 'content-type': 'application/json', 'paysync-signature': sig }, body: raw }), env);
    return { status: r.status, json: (await r.json()) as any };
  };
  const pay = async (amount = 50000, who = c) => { const r = await who.post('/api/account/deposits/online', { methodCode: 'easypaisa', amount }); return { ...r, d: { id: r.json.id, ref: r.json.checkoutUrl?.split('/').pop() } }; };
  const wallet = async () => (await c.get('/api/account/wallet')).json;
  return { env, app, admin, set, c, id, calls, event, send, pay, wallet };
}

test('off by default and hidden without secrets; the store behaves as before', async () => {
  const x = await setup({}, 'everyone');
  assert.equal(x.set.status, 400); assert.match(x.set.json.error.message, /PAYSYNC_URL, PAYSYNC_KEY, PAYSYNC_WEBHOOK_SECRET/);
  assert.ok((await x.c.get('/api/public/payment-methods')).json.every((m: any) => !m.online));
  assert.equal((await x.pay()).status, 400);
  assert.equal((await x.send(x.event({ id: 'x', ref: 'y' }))).status, 503);
  const y = await setup(LIVE, 'off'); assert.equal((await y.pay()).status, 400); assert.equal(y.calls.length, 0);
});

test('verified payment credits once however often and however concurrently it is delivered', async () => {
  const x = await setup(); assert.equal(x.set.status, 200, JSON.stringify(x.set.json));
  const p = await x.pay(); assert.equal(p.status, 201); assert.equal(p.json.checkoutUrl, 'https://pay.example/pay/pay_1');
  const sent = x.calls.at(-1); assert.equal(sent.auth, 'Bearer ps_live_abc');
  assert.deepEqual([sent.body.amount, sent.body.currency, sent.body.merchant_order_id, sent.body.customer_id, sent.body.purpose], ['500.00', 'PKR', p.d.id, x.id, 'wallet']);
  let w = await x.wallet(); assert.equal(w.balance, 0); assert.equal(w.deposits[0].checkoutUrl, p.json.checkoutUrl); assert.equal(w.deposits[0].status, 'pending');
  const e = x.event(p.d);
  const rs = await Promise.all([x.send(e), x.send(e), x.send(e), x.send(x.event(p.d))]);
  assert.ok(rs.every((r) => r.status === 200 && r.json.credited === true), JSON.stringify(rs));
  assert.deepEqual((await x.send(e)).json, { credited: true });
  w = await x.wallet(); assert.equal(w.balance, 50000); assert.equal(w.transactions.filter((t: any) => t.kind === 'deposit').length, 1); assert.equal(w.deposits[0].status, 'approved'); assert.equal(w.deposits[0].checkoutUrl, null);
  const row = (await x.admin.get('/api/admin/deposits')).json.items[0]; assert.equal(row.sender_name, 'PaySync'); assert.equal(row.sender_account, 'manual'); assert.equal(row.reviewed_by, null);
});

test('forged, altered, old and unsigned webhooks change nothing', async () => {
  const x = await setup(); const p = await x.pay(); const e = x.event(p.d);
  for (const o of [{ secret: 'whsec_wrong' }, { t: Math.floor(Date.now() / 1000) - 400 }, { raw: JSON.stringify({ ...e, amount_minor: 1 }) }, { header: '' }, { header: 't=1,v1=zz' }])
    assert.equal((await x.send(e, o)).status, 401, JSON.stringify(o));
  assert.equal((await x.wallet()).balance, 0);
});

test('events whose details differ from the deposit are ignored and staff are told', async () => {
  const x = await setup(); const p = await x.pay();
  for (const over of [{ amount_minor: 5000000 }, { customer_id: 'someone-else' }, { currency: 'USD' }, { payment_method: 'jazzcash' }, { payment_id: 'pay_other' }, { merchant_order_id: 'nope' }]) {
    const r = await x.send(x.event(p.d, over)); assert.equal(r.status, 200); assert.equal(r.json.credited, false, JSON.stringify(over));
  }
  assert.equal((await x.wallet()).balance, 0);
  assert.equal((await x.env.DB.prepare("SELECT COUNT(*) n FROM notifications WHERE title LIKE 'PaySync event does not match%'").first()).n, 5);
  // a normal manual deposit can never be credited by a webhook
  const m = await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID7777777' });
  assert.equal((await x.send(x.event({ id: m.json.id, ref: 'TID7777777' }))).json.credited, false);
  assert.equal((await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'pay_1' })).status, 400);
});

test('test and simulated payments never become wallet money', async () => {
  const x = await setup();
  for (const [i, over] of [{ environment: 'test' }, { verification_method: 'simulated' }, { verification_method: undefined }].entries()) {
    const p = await x.pay(50000 + i * 100); const r = await x.send(x.event(p.d, { amount_minor: 50000 + i * 100, ...over })); assert.equal(r.json.credited, false);
    assert.equal(r.json.fulfilled, over.environment === 'test' ? true : undefined);
  }
  const w = await x.wallet(); assert.equal(w.balance, 0); assert.ok(w.deposits.every((d: any) => /^TEST payment/.test(d.review_note)));
});

test('a test key is for staff only; staff testing allows PKR 10 and customers see nothing', async () => {
  const x = await setup({ ...LIVE, PAYSYNC_KEY: 'ps_test_abc' }, 'everyone'); assert.equal(x.set.status, 400);
  assert.equal((await x.admin.put('/api/admin/paysync', { mode: 'staff' })).status, 200);
  assert.equal((await x.pay()).status, 400);
  assert.ok((await x.c.get('/api/public/payment-methods')).json.every((m: any) => !m.online));
  assert.ok((await new Client(x.app, x.env).get('/api/public/payment-methods')).json.every((m: any) => !m.online));
  const m = (await x.admin.get('/api/public/payment-methods')).json.find((v: any) => v.code === 'easypaisa'); assert.deepEqual([m.online, m.onlineMin, m.minAmount], [true, 1000, 10000]);
  assert.equal((await x.pay(1000, x.admin)).status, 201); assert.equal((await x.pay(900, x.admin)).status, 400);
  assert.equal((await x.c.put('/api/admin/paysync', { mode: 'off' })).status, 403);
});

test('pressing twice continues the same payment; limits apply', async () => {
  const x = await setup(); const a = await x.pay(), b = await x.pay(); assert.equal(a.json.id, b.json.id); assert.equal(x.calls.filter((c) => c.body).length, 1);
  assert.equal((await x.pay(9900)).status, 400); assert.equal((await x.pay(5_000_100)).status, 400);
});

test('expired deposit is closed, and a late confirmation still credits it', async () => {
  const x = await setup(); const p = await x.pay();
  await x.send(x.event(p.d, { event: 'payment.expired', verification_method: undefined })); let w = await x.wallet(); assert.equal(w.deposits[0].status, 'rejected');
  assert.equal((await x.send(x.event(p.d))).json.credited, true);
  await x.send(x.event(p.d, { event: 'payment.expired' }));               // arrives out of order
  w = await x.wallet(); assert.equal(w.balance, 50000); assert.equal(w.deposits[0].status, 'approved'); assert.equal(w.deposits[0].review_note, 'Payment confirmed');
});

test('review: staff are told once; a deposit rejected by staff is not credited by PaySync', async () => {
  const x = await setup(); const p = await x.pay(); const r = x.event(p.d, { event: 'payment.review_required' }); await x.send(r); await x.send(r);
  assert.equal((await x.env.DB.prepare("SELECT COUNT(*) n FROM notifications WHERE title='PaySync payment needs your check'").first()).n, 1);
  assert.equal((await x.wallet()).balance, 0);
  await x.admin.post(`/api/admin/deposits/${p.d.id}/reject`, { note: 'Not received' });
  assert.equal((await x.send(x.event(p.d))).json.credited, false); assert.equal((await x.wallet()).balance, 0);
});

test('approved by staff first, then confirmed by PaySync: one credit', async () => {
  const x = await setup(); const p = await x.pay(); assert.equal((await x.admin.post(`/api/admin/deposits/${p.d.id}/approve`)).status, 200);
  assert.equal((await x.send(x.event(p.d))).json.credited, true); assert.equal((await x.wallet()).balance, 50000);
});

test('when PaySync refuses or is down, the customer gets the manual form and no inner details', async () => {
  const x = await setup(LIVE, 'everyone', { fail: true }); const p = await x.pay();
  assert.equal(p.status, 502); assert.equal(p.json.error.code, 'paysync_unavailable'); assert.ok(!JSON.stringify(p.json).includes('secret detail'));
  assert.equal((await x.wallet()).deposits[0].status, 'rejected');
  assert.equal((await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'TID1234567' })).status, 201);
});

test('an approval that loses to another decision at the same moment never moves the balance', async () => {
  for (const other of ['rejected', 'approved']) {
    const x = await setup(); const m = await x.c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 50000, reference: 'RACE12345' });
    const admin2 = await newStaff(x.app, x.env, ['finance_manager']); const batch = x.env.DB.batch.bind(x.env.DB); let once = true;
    x.env.DB.batch = async (s: any[]) => {
      if (once && s.some((q) => /status='approved'/.test(q.sql))) { once = false; const r = await admin2.post(`/api/admin/deposits/${m.json.id}/${other === 'approved' ? 'approve' : 'reject'}`, { note: 'other decision' }); assert.equal(r.status, 200); }
      return batch(s);
    };
    assert.equal((await x.admin.post(`/api/admin/deposits/${m.json.id}/approve`)).status, 409);
    assert.equal((await x.wallet()).balance, other === 'approved' ? 50000 : 0);
  }
});

test('the test event PaySync sends from its own dashboard is answered; a second secret is accepted; nothing is credited', async () => {
  const x = await setup({ ...LIVE, PAYSYNC_WEBHOOK_SECRET: `whsec_for_test, ${SECRET}` });
  const e = x.event({ id: 'TEST-1', ref: 'pay_dash' }, { environment: 'test', customer_id: 'demo', verification_method: 'simulated' });
  assert.deepEqual((await x.send(e, { secret: 'whsec_for_test' })).json, { credited: false, fulfilled: true, note: 'test payment, no money added' });
  assert.equal((await x.send(x.event({ id: 'NOPE', ref: 'pay_x' }))).json.fulfilled, undefined);   // live and unknown: never acknowledged
  assert.equal((await x.send(e, { secret: 'whsec_other' })).status, 401); assert.equal((await x.wallet()).balance, 0);
});
