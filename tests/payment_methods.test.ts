import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../worker/index';
import { makeEnv, newCustomer, newStaff } from './helpers/app';

const base = { enabled: true, accountTitle: 'Noorix', accountNumber: '03001234567', instructions: 'Step one\nStep two', minAmount: 10000, maxAmount: 5_000_000 };

test('admin can brand a method with logo, QR, bank details; customers see them', async () => {
  const env = makeEnv(); const app = createApp(); const admin = await newStaff(app, env, ['root']);
  const r = await admin.put('/api/admin/payment-methods/easypaisa', { ...base, name: 'Easypaisa', logoKey: 'img/logo1.png', qrKey: 'img/qr1.png', bankName: 'Telenor Bank', iban: 'PK00TEST0000000000000000', brandColor: '#2FB34A', sortOrder: 1 });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  const { c } = await newCustomer(app, env);
  const list = (await c.get('/api/public/payment-methods')).json; const m = list.find((x: any) => x.code === 'easypaisa');
  assert.equal(m.logoUrl, '/files/img/logo1.png'); assert.equal(m.qrUrl, '/files/img/qr1.png'); assert.equal(m.bankName, 'Telenor Bank'); assert.equal(m.color, '#2FB34A');
  // an older client that omits the new fields must not wipe them
  assert.equal((await admin.put('/api/admin/payment-methods/easypaisa', { ...base })).status, 200);
  assert.equal((await c.get('/api/public/payment-methods')).json.find((x: any) => x.code === 'easypaisa').qrUrl, '/files/img/qr1.png');
  // explicit null removes the image
  assert.equal((await admin.put('/api/admin/payment-methods/easypaisa', { ...base, qrKey: null })).status, 200);
  assert.equal((await c.get('/api/public/payment-methods')).json.find((x: any) => x.code === 'easypaisa').qrUrl, null);
});

test('image keys and colours are validated; min cannot exceed max', async () => {
  const env = makeEnv(); const app = createApp(); const admin = await newStaff(app, env, ['root']);
  for (const bad of [{ logoKey: '../secret' }, { qrKey: 'delivery/abc.pdf' }, { logoKey: 'https://evil.example/x.png' }, { brandColor: 'red' }, { minAmount: 900000, maxAmount: 10000 }])
    assert.equal((await admin.put('/api/admin/payment-methods/easypaisa', { ...base, ...bad })).status, 400, JSON.stringify(bad));
});

test('admin adds a new method, it starts disabled, and can delete it only while unused', async () => {
  const env = makeEnv(); const app = createApp(); const admin = await newStaff(app, env, ['root']);
  const add = await admin.post('/api/admin/payment-methods', { name: 'Naya Pay' }); assert.equal(add.status, 201); assert.equal(add.json.code, 'naya_pay');
  assert.equal((await admin.post('/api/admin/payment-methods', { name: 'Naya Pay' })).json.code, 'naya_pay_2');
  const { c } = await newCustomer(app, env);
  assert.ok(!(await c.get('/api/public/payment-methods')).json.some((x: any) => x.code === 'naya_pay'));      // disabled: hidden
  assert.equal((await admin.put('/api/admin/payment-methods/naya_pay', { ...base, enabled: true })).status, 200);
  assert.ok((await c.get('/api/public/payment-methods')).json.some((x: any) => x.code === 'naya_pay'));
  const d = await c.post('/api/account/deposits', { methodCode: 'naya_pay', amount: 20000, reference: 'NAYA00001' }); assert.equal(d.status, 201);
  assert.equal((await admin.del('/api/admin/payment-methods/naya_pay')).status, 409);                       // has a deposit
  assert.equal((await admin.del('/api/admin/payment-methods/naya_pay_2')).status, 200);                      // unused
  assert.equal((await admin.del('/api/admin/payment-methods/payfast')).status, 400);                         // gateway
});
