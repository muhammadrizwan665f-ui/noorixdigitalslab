import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../worker/index';
import { Client, makeEnv, newCustomer, newStaff } from './helpers/app';
import { parseDurationDays } from '../worker/services/renewals';
import { computeBonus } from '../worker/services/rewards';

async function setup(settings: Record<string, string> = {}) {
  const env = makeEnv(); const app = createApp();
  const admin = await newStaff(app, env, ['root']);
  assert.equal((await admin.put('/api/admin/payment-methods/easypaisa', { enabled: true, accountTitle: 'T', accountNumber: '0300', instructions: 'Pay', minAmount: 10000, maxAmount: 50_000_000 })).status, 200);
  if (Object.keys(settings).length) assert.equal((await admin.put('/api/admin/settings', settings)).status, 200);
  return { env, app, admin };
}
let tid = 0;
const fund = async (admin: Client, c: Client, amount: number) => {
  const d = await c.post('/api/account/deposits', { methodCode: 'easypaisa', amount, reference: 'SALES' + String(++tid).padStart(5, '0') });
  assert.equal(d.status, 201);
  assert.equal((await admin.post(`/api/admin/deposits/${d.json.id}/approve`, {})).status, 200);
  return d.json.id as string;
};
const bal = async (c: Client) => (await c.get('/api/auth/me')).json.balance as number;
const invariant = async (env: any) => {
  const bad = await env.DB.prepare('SELECT w.user_id FROM wallet_accounts w WHERE w.balance <> COALESCE((SELECT SUM(amount) FROM wallet_transactions t WHERE t.user_id=w.user_id),0)').all();
  assert.equal(bad.results.length, 0, 'wallet balance must equal ledger sum');
  const last = await env.DB.prepare('SELECT COUNT(*) n FROM wallet_accounts w WHERE w.balance <> COALESCE((SELECT balance_after FROM wallet_transactions t WHERE t.user_id=w.user_id ORDER BY t.rowid DESC LIMIT 1),0)').first();
  assert.equal(last.n, 0, 'latest balance_after must equal balance');
};
const planOf = async (env: any, slug: string) => (await env.DB.prepare('SELECT id FROM product_plans WHERE product_id=? ORDER BY sort_order').bind('prd_' + slug).first()).id as string;
const productIdsByDelivery = async (env: any, type: string, n: number) => (await env.DB.prepare("SELECT id FROM products WHERE delivery_type=? AND status='active' LIMIT ?").bind(type, n).all()).results.map((r: any) => r.id as string);
const firstPlan = async (env: any, productId: string) => (await env.DB.prepare('SELECT id,price FROM product_plans WHERE product_id=? AND status=\'active\' ORDER BY price LIMIT 1').bind(productId).first()) as { id: string; price: number };
const order = (c: Client, planId: string, key: string) => c.post('/api/account/orders', { items: [{ planId, input: { account_email: 'me@example.com' } }], idempotencyKey: key });

const mk = async (admin: Client, env: any, name: string, deliveryType: 'automatic' | 'manual', price: number, planName = 'Plan') => {
  const r = await admin.post('/api/admin/products', { name, categoryId: 'cat_software', status: 'active', deliveryType, plans: [{ name: planName, price }] });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  const row = await env.DB.prepare('SELECT p.id pid, pl.id planId FROM products p JOIN product_plans pl ON pl.product_id=p.id WHERE p.name=?').bind(name).first();
  return { pid: row.pid as string, plan: row.planId as string, price };
};

test('duration parser reads real plan names and ignores lifetime/unknown', () => {
  assert.equal(parseDurationDays('1 Month'), 30);
  assert.equal(parseDurationDays('30 Days'), 30);
  assert.equal(parseDurationDays('[PRO LITE - 1 YEAR]'), 365);
  assert.equal(parseDurationDays('3 Months'), 91);
  assert.equal(parseDurationDays('2 weeks'), 14);
  assert.equal(parseDurationDays('', 'Netflix Monthly'), 30);
  assert.equal(parseDurationDays('Lifetime'), null);
  assert.equal(parseDurationDays('45K Credits'), null);
  assert.equal(parseDurationDays(null, undefined), null);
});

test('bonus tiers: off by default, highest matching tier wins, capped', () => {
  assert.equal(computeBonus({}, 500000).bonus, 0);
  const s = { bonus_enabled: '1', bonus_t1_min: '1000', bonus_t1_pct: '3', bonus_t2_min: '5000', bonus_t2_pct: '5' };
  assert.equal(computeBonus(s, 99999).bonus, 0);                 // under PKR 1000
  assert.equal(computeBonus(s, 100000).bonus, 3000);             // PKR 1000 -> PKR 30
  assert.equal(computeBonus(s, 500000).bonus, 25000);            // PKR 5000 -> 5% = PKR 250
  assert.equal(computeBonus({ ...s, bonus_t2_pct: '90' }, 500000).pct, 50);   // capped at 50%
});

test('top-up bonus is credited once, in the ledger, with the deposit', async () => {
  const { env, app, admin } = await setup({ bonus_enabled: '1', bonus_t1_min: '1000', bonus_t1_pct: '3', bonus_t2_min: '5000', bonus_t2_pct: '5' });
  const { c } = await newCustomer(app, env);
  const id = await fund(admin, c, 500000);
  assert.equal(await bal(c), 525000);                              // PKR 5000 + 5%
  assert.equal((await admin.post(`/api/admin/deposits/${id}/approve`, {})).status, 409);
  assert.equal(await bal(c), 525000);
  await invariant(env);
  const small = await newCustomer(app, env); await fund(admin, small.c, 50000);
  assert.equal(await bal(small.c), 50000);                         // below tier 1: no bonus
  await invariant(env);
});

test('referral: reward only on the friend’s first approved deposit, once, and never to oneself', async () => {
  const { env, app, admin } = await setup({ referral_enabled: '1', referral_reward_referrer: '100', referral_reward_new_user: '50', referral_min_deposit: '500' });
  const a = await newCustomer(app, env); const ref = await a.c.get('/api/account/referral');
  assert.equal(ref.status, 200); assert.match(ref.json.code, /^[A-Z0-9]{7}$/);
  assert.equal((await a.c.get('/api/account/referral')).json.code, ref.json.code);     // stable
  const b = new Client(app, env);
  const reg = await b.post('/api/auth/register', { name: 'Friend', email: 'friend@example.com', password: 'Password123!', ref: ref.json.code });
  assert.equal(reg.status, 201);
  await fund(admin, b, 20000);                                      // below PKR 500 minimum: no reward
  assert.equal(await bal(a.c), 0); assert.equal(await bal(b), 20000);
  await fund(admin, b, 100000);                                     // not the first deposit any more: still nothing
  assert.equal(await bal(a.c), 0);
  const c2 = new Client(app, env);
  assert.equal((await c2.post('/api/auth/register', { name: 'Second', email: 'second@example.com', password: 'Password123!', ref: ref.json.code })).status, 201);
  await fund(admin, c2, 100000);                                    // first deposit >= minimum
  assert.equal(await bal(a.c), 10000);                              // referrer +PKR 100
  assert.equal(await bal(c2), 105000);                              // friend +PKR 50
  assert.equal((await a.c.get('/api/account/referral')).json.rewarded, 1);
  await invariant(env);
  // bad / own code is ignored, signup still works
  const d = new Client(app, env);
  assert.equal((await d.post('/api/auth/register', { name: 'Nobody', email: 'nobody@example.com', password: 'Password123!', ref: 'ZZZZZZZ' })).status, 201);
});

test('referral rewards stay off unless enabled', async () => {
  const { env, app, admin } = await setup();
  const a = await newCustomer(app, env); const code = (await a.c.get('/api/account/referral')).json.code;
  const b = new Client(app, env); await b.post('/api/auth/register', { name: 'Friend', email: 'f2@example.com', password: 'Password123!', ref: code });
  await fund(admin, b, 100000);
  assert.equal(await bal(a.c), 0); assert.equal(await bal(b), 100000); await invariant(env);
});

test('renewals: expiry is stamped on delivery, reminder sent once, one-click renew buys the same plan', async () => {
  const { env, app, admin } = await setup();
  const { c, id } = await newCustomer(app, env); await fund(admin, c, 5_000_000);
  const p = await mk(admin, env, 'Renewable', 'automatic', 10000, '1 Month');
  await admin.post(`/api/admin/inventory/${p.plan}/bulk`, { lines: ['k:one', 'k:two', 'k:three'] });
  assert.equal((await order(c, p.plan, 'renew-key-0001')).status, 201);
  const item = await env.DB.prepare('SELECT i.* FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.user_id=?').bind(id).first<any>();
  assert.equal(item.duration_days, 30); assert.equal(item.status, 'completed');
  const msLeft = new Date(item.expires_at).getTime() - Date.now(); assert.ok(msLeft > 29 * 86400000 && msLeft < 31 * 86400000, 'expiry ~30 days out');

  assert.equal((await c.get('/api/account/renewals')).json.length, 0);           // not due yet
  await env.DB.prepare("UPDATE order_items SET expires_at=strftime('%Y-%m-%dT%H:%M:%fZ','now','+2 days') WHERE id=?").bind(item.id).run();
  const due = await c.get('/api/account/renewals'); assert.equal(due.json.length, 1);

  const { sendRenewalReminders } = await import('../worker/services/renewals');
  assert.equal(await sendRenewalReminders(env), 1);
  assert.equal(await sendRenewalReminders(env), 0);                              // only once
  const n = await env.DB.prepare("SELECT COUNT(*) n FROM notifications WHERE user_id=? AND type='renewal'").bind(id).first<any>(); assert.equal(n.n, 1);

  const stranger = await newCustomer(app, env);
  assert.equal((await stranger.c.post(`/api/account/order-items/${item.id}/renew`, { idempotencyKey: 'renew-other-001' })).status, 404);
  const before = await bal(c);
  const r = await c.post(`/api/account/order-items/${item.id}/renew`, { idempotencyKey: 'renew-key-0002' }); assert.equal(r.status, 201, JSON.stringify(r.json));
  const again = await c.post(`/api/account/order-items/${item.id}/renew`, { idempotencyKey: 'renew-key-0002' });
  assert.ok(again.status === 200 || again.status === 201);                       // double click is a replay
  assert.equal(before - (await bal(c)), 10000);                                  // charged exactly once
  assert.equal((await c.get('/api/account/renewals')).json.length, 0);           // already renewed
  await invariant(env);
});

test('renew without enough balance is refused and charges nothing', async () => {
  const { env, app, admin } = await setup();
  const { c, id } = await newCustomer(app, env); await fund(admin, c, 10000);
  const p = await mk(admin, env, 'Pricey', 'manual', 10000, '1 Month');
  assert.equal((await order(c, p.plan, 'poor-key-00001')).status, 201);
  assert.equal(await bal(c), 0);
  const item = await env.DB.prepare('SELECT i.id FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.user_id=?').bind(id).first<any>();
  await env.DB.prepare("UPDATE order_items SET status='completed' WHERE id=?").bind(item.id).run();
  const r = await c.post(`/api/account/order-items/${item.id}/renew`, { idempotencyKey: 'poor-key-00002' });
  assert.ok(r.status >= 400 && r.status < 500, 'status ' + r.status);
  assert.equal(await bal(c), 0); await invariant(env);
});

test('reviews: only after delivery, once per product, visible with rating, hideable by staff', async () => {
  const { env, app, admin } = await setup();
  const { c, id } = await newCustomer(app, env); await fund(admin, c, 50_000_000);
  const [pid] = await productIdsByDelivery(env, 'manual', 1); const plan = await firstPlan(env, pid);
  assert.equal((await order(c, plan.id, 'review-key-001')).status, 201);
  const item = await env.DB.prepare('SELECT i.id FROM order_items i JOIN orders o ON o.id=i.order_id WHERE o.user_id=?').bind(id).first<any>();
  assert.equal((await c.post('/api/account/reviews', { orderItemId: item.id, rating: 5, body: 'great' })).status, 400);    // not delivered yet
  await env.DB.prepare("UPDATE order_items SET status='completed' WHERE id=?").bind(item.id).run();
  assert.equal((await c.post('/api/account/reviews', { orderItemId: item.id, rating: 9 })).status, 400);                   // invalid rating
  assert.equal((await c.post('/api/account/reviews', { orderItemId: item.id, rating: 4, body: 'Fast and works well' })).status, 201);
  assert.equal((await c.post('/api/account/reviews', { orderItemId: item.id, rating: 1 })).status, 409);                    // once
  const stranger = await newCustomer(app, env);
  assert.equal((await stranger.c.post('/api/account/reviews', { orderItemId: item.id, rating: 1 })).status, 400);           // not theirs
  const slug = (await env.DB.prepare('SELECT slug FROM products WHERE id=?').bind(pid).first<any>()).slug;
  const page = await c.get(`/api/public/products/${slug}`);
  assert.equal(page.json.reviews.length, 1); assert.equal(page.json.reviews[0].rating, 4);
  assert.ok(!/@|Test User$/.test(page.json.reviews[0].author) || page.json.reviews[0].author.endsWith('.'), 'author shortened');
  const list = await c.get('/api/public/products'); const card = (list.json.items ?? list.json).find((p: any) => p.id === pid);
  assert.deepEqual(card.rating, { avg: 4, count: 1 });
  const rid = (await admin.get('/api/admin/reviews')).json[0].id;
  assert.equal((await admin.put(`/api/admin/reviews/${rid}`, { status: 'hidden' })).status, 200);
  assert.equal((await c.get(`/api/public/products/${slug}`)).json.reviews.length, 0);
});

test('bundle: discount only when every product is in the cart, totals add up', async () => {
  const { env, app, admin } = await setup();
  const { c } = await newCustomer(app, env); await fund(admin, c, 5_000_000);
  const a = await mk(admin, env, 'Bundle A', 'manual', 20000), b = await mk(admin, env, 'Bundle B', 'manual', 30000), x = await mk(admin, env, 'Bundle X', 'manual', 40000);
  assert.equal((await admin.post('/api/admin/bundles', { name: 'Combo', discountPercent: 10, active: true, productIds: [a.pid] })).status, 400);
  const mkb = await admin.post('/api/admin/bundles', { name: 'Combo', discountPercent: 10, active: true, productIds: [a.pid, b.pid] }); assert.equal(mkb.status, 201, JSON.stringify(mkb.json));
  const q = (ids: string[]) => c.post('/api/public/quote', { items: ids.map((planId) => ({ planId, input: { account_email: 'me@example.com' } })) });
  assert.equal((await q([a.plan])).json.bundleDiscount, 0);
  const both = await q([a.plan, b.plan]);
  assert.equal(both.json.bundleDiscount, 5000);                       // 10% of both plans (PKR 500)
  assert.equal(both.json.total, 50000 - 5000);
  assert.equal((await q([a.plan, x.plan])).json.bundleDiscount, 0);   // other combination: nothing
  assert.equal((await c.get('/api/public/bundles')).json.length, 1);
  const bal0 = await bal(c);
  const items = [a, b].map((p) => ({ planId: p.plan, input: { account_email: 'me@example.com' } }));
  assert.equal((await c.post('/api/account/orders', { items, idempotencyKey: 'bundle-key-0001' })).status, 201);
  assert.equal(bal0 - (await bal(c)), 45000);
  await invariant(env);
});

test('cart suggestions never include what is already in the cart', async () => {
  const { env, app } = await setup(); const { c } = await newCustomer(app, env);
  const [p1] = await productIdsByDelivery(env, 'manual', 1); const a = await firstPlan(env, p1);
  const r = await c.get(`/api/public/suggestions?plans=${a.id}`); assert.equal(r.status, 200);
  assert.ok(r.json.length <= 4); assert.ok(!r.json.some((x: any) => x.id === p1));
  assert.deepEqual((await c.get('/api/public/suggestions')).json, []);
});

test('new deposit and manual order alert the team (in-app); settings validated', async () => {
  const { env, app, admin } = await setup();
  const { c } = await newCustomer(app, env);
  await c.post('/api/account/deposits', { methodCode: 'easypaisa', amount: 100000, reference: 'ALERT0001' });
  const n = await env.DB.prepare("SELECT COUNT(*) n FROM notifications WHERE type='admin' AND title='New deposit to verify'").first<any>(); assert.ok(n.n >= 1);
  assert.equal((await admin.put('/api/admin/settings', { bonus_t1_pct: '80' })).status, 400);
  assert.equal((await admin.put('/api/admin/settings', { meta_pixel_id: 'abc' })).status, 400);
  assert.equal((await admin.put('/api/admin/settings', { alert_email: 'nope' })).status, 400);
  assert.equal((await admin.put('/api/admin/settings', { meta_pixel_id: '1234567890', deposit_eta: 'Usually within 10 minutes' })).status, 200);
  assert.equal((await c.get('/api/public/settings')).json.deposit_eta, 'Usually within 10 minutes');
});
