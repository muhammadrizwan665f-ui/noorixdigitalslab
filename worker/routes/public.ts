import { Hono } from 'hono';
import { z } from 'zod';
import type { HonoEnv } from '../types';
import { body, notFound, parse } from '../lib/http';
import { getSettings } from '../lib/notify';
import { rateLimit } from '../lib/ratelimit';
import { quote } from '../services/checkout';
import { requireAuth } from '../lib/auth';
import { onlineMethods, onlineMin } from '../services/paysync';

export const pub = new Hono<HonoEnv>();

export const IN_STOCK = `EXISTS (SELECT 1 FROM product_plans pl WHERE pl.product_id=p.id AND pl.status='active' AND (
  (p.delivery_type='automatic' AND EXISTS (SELECT 1 FROM product_inventory i WHERE i.plan_id=pl.id AND i.status='available'))
  OR (p.delivery_type<>'automatic' AND (pl.stock_limit IS NULL OR pl.stock_limit>0))))`;
export const CARD_SQL = `SELECT p.id, p.slug, p.name, p.short_description, p.brand_color, p.image_key, p.delivery_type, p.is_featured, p.is_trending, p.is_deal, p.is_demo, p.sales_count,
  c.name category_name, c.slug category_slug,
  (SELECT MIN(price) FROM product_plans pl WHERE pl.product_id=p.id AND pl.status='active') from_price,
  (SELECT compare_price FROM product_plans pl WHERE pl.product_id=p.id AND pl.status='active' ORDER BY price LIMIT 1) compare_price,
  (SELECT ROUND(AVG(rating),1) FROM product_reviews r WHERE r.product_id=p.id AND r.status='published') rating_avg,
  (SELECT COUNT(*) FROM product_reviews r WHERE r.product_id=p.id AND r.status='published') rating_count,
  ${IN_STOCK} in_stock
  FROM products p JOIN product_categories c ON c.id=p.category_id`;
export const WHERE_LIVE = `p.status='active' AND c.active=1 AND EXISTS (SELECT 1 FROM product_plans pl WHERE pl.product_id=p.id AND pl.status='active')`;

export const card = (r: any) => ({
  id: r.id, slug: r.slug, name: r.name, shortDescription: r.short_description, brandColor: r.brand_color,
  imageUrl: r.image_key ? `/files/${r.image_key}` : null, deliveryType: r.delivery_type, category: r.category_name, categorySlug: r.category_slug,
  fromPrice: r.from_price, comparePrice: r.compare_price, inStock: !!r.in_stock, featured: !!r.is_featured, trending: !!r.is_trending, deal: !!r.is_deal, demo: !!r.is_demo,
  rating: r.rating_count ? { avg: r.rating_avg, count: r.rating_count } : null, sold: r.sales_count ?? 0,
});
const PUBLIC_SETTINGS = ['site_name', 'tagline', 'whatsapp', 'support_email', 'announcement', 'announcement_active', 'hero_title', 'hero_subtitle', 'currency', 'maintenance', 'registration_open', 'min_deposit', 'brand_name', 'brand_tagline', 'brand_parent', 'brand_slogan', 'contact_address', 'social_facebook', 'social_instagram', 'social_tiktok', 'social_youtube', 'social_x',
  'bonus_enabled', 'bonus_t1_min', 'bonus_t1_pct', 'bonus_t2_min', 'bonus_t2_pct', 'referral_enabled', 'referral_reward_referrer', 'referral_reward_new_user', 'referral_min_deposit', 'deposit_eta', 'meta_pixel_id', 'usdt_enabled', 'usdt_rate'];
const SETTING_DEFAULTS: Record<string, string> = { usdt_enabled: '1', usdt_rate: '290' };
export const pubSettings = (s: Record<string, string>) => Object.fromEntries(PUBLIC_SETTINGS.map((k) => [k, s[k] || SETTING_DEFAULTS[k] || '']));

pub.get('/settings', async (c) => c.json(pubSettings(await getSettings(c.env))));

pub.get('/home', async (c) => {
  const db = c.env.DB;
  const list = async (flag: string, n: number) => (await db.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.${flag}=1 ORDER BY p.sales_count DESC, p.created_at DESC LIMIT ?`).bind(n).all()).results.map(card);
  const [banners, cats, featured, trending, deals, best, s] = await Promise.all([
    db.prepare('SELECT id,title,subtitle,image_key,cta_label,cta_url FROM homepage_banners WHERE active=1 ORDER BY sort_order').all<any>(),
    db.prepare(`SELECT c.slug,c.name,c.icon,c.description,(SELECT COUNT(*) FROM products p WHERE p.category_id=c.id AND p.status='active') n FROM product_categories c WHERE c.active=1 ORDER BY c.sort_order`).all<any>(),
    list('is_featured', 8), list('is_trending', 8), list('is_deal', 8),
    db.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.sales_count>0 ORDER BY p.sales_count DESC, p.created_at DESC LIMIT 8`).all<any>(),
    getSettings(c.env),
  ]);
  return c.json({ settings: pubSettings(s), banners: banners.results.map((b) => ({ ...b, imageUrl: b.image_key ? `/files/${b.image_key}` : null })), categories: cats.results, featured, trending, deals, bestSellers: best.results.map((r) => ({ ...card(r), bestSeller: true })) });
});

pub.get('/categories', async (c) => c.json((await c.env.DB.prepare(`SELECT c.slug,c.name,c.icon,c.description,(SELECT COUNT(*) FROM products p WHERE p.category_id=c.id AND p.status='active') n FROM product_categories c WHERE c.active=1 ORDER BY c.sort_order`).all()).results));

pub.get('/products', async (c) => {
  const q = parse(z.object({
    q: z.string().trim().max(80).optional(), category: z.string().max(60).optional(),
    min: z.coerce.number().int().min(0).optional(), max: z.coerce.number().int().min(0).optional(),
    sort: z.enum(['popular', 'newest', 'price_asc', 'price_desc', 'name']).default('popular'),
    flag: z.enum(['trending', 'deal', 'featured']).optional(),
    page: z.coerce.number().int().min(1).default(1), pageSize: z.coerce.number().int().min(1).max(48).default(12),
  }), c.req.query());
  const w: string[] = [WHERE_LIVE]; const a: unknown[] = [];
  if (q.q) { w.push('(p.name LIKE ? OR p.short_description LIKE ?)'); const l = `%${q.q.replace(/[%_]/g, '')}%`; a.push(l, l); }
  if (q.category) { w.push('c.slug=?'); a.push(q.category); }
  if (q.flag) w.push(`p.is_${q.flag}=1`);
  if (q.min != null) { w.push('(SELECT MIN(price) FROM product_plans pl WHERE pl.product_id=p.id AND pl.status=\'active\') >= ?'); a.push(q.min * 100); }
  if (q.max != null) { w.push('(SELECT MIN(price) FROM product_plans pl WHERE pl.product_id=p.id AND pl.status=\'active\') <= ?'); a.push(q.max * 100); }
  const order = { popular: 'p.sales_count DESC, p.created_at DESC', newest: 'p.created_at DESC', price_asc: 'from_price ASC', price_desc: 'from_price DESC', name: 'p.name COLLATE NOCASE' }[q.sort];
  const where = w.join(' AND ');
  const total = await c.env.DB.prepare(`SELECT COUNT(*) n FROM products p JOIN product_categories c ON c.id=p.category_id WHERE ${where}`).bind(...a).first<{ n: number }>();
  const rows = await c.env.DB.prepare(`${CARD_SQL} WHERE ${where} ORDER BY ${order} LIMIT ? OFFSET ?`).bind(...a, q.pageSize, (q.page - 1) * q.pageSize).all();
  return c.json({ items: rows.results.map(card), total: total?.n ?? 0, page: q.page, pageSize: q.pageSize });
});

/** Products for a blog article: the named ones first (hidden or deleted ones are skipped), then best sellers of the category. */
export async function shopItems(env: HonoEnv['Bindings'], slugs: string[], category?: string, limit = 4) {
  const want = [...new Set(slugs)].slice(0, 8);
  const a = want.length ? (await env.DB.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.is_demo=0 AND p.slug IN (${want.map(() => '?').join(',')})`).bind(...want).all<any>()).results.sort((x, y) => want.indexOf(x.slug) - want.indexOf(y.slug)) : [];
  if (category && a.length < limit) {
    const fill = (await env.DB.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.is_demo=0 AND c.slug=? ORDER BY p.sales_count DESC, p.created_at DESC LIMIT 12`).bind(category).all<any>()).results;
    for (const x of fill) if (a.length < limit && !a.some((y) => y.id === x.id)) a.push(x);
  }
  return a.slice(0, limit).map(card);
}
pub.get('/shop', async (c) => {
  const q = parse(z.object({ slugs: z.string().max(900).default(''), category: z.string().max(60).optional() }), c.req.query());
  return c.json(await shopItems(c.env, q.slugs.split(',').filter(Boolean), q.category));
});

pub.get('/products/:slug', async (c) => {
  const p = await c.env.DB.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.slug=?`).bind(c.req.param('slug')).first<any>();
  if (!p) throw notFound('Product not found');
  const full = await c.env.DB.prepare('SELECT description,features,input_fields,terms,refund_eligible,refund_policy,seo_title,seo_description FROM products WHERE id=?').bind(p.id).first<any>();
  const plans = await c.env.DB.prepare(
    `SELECT pl.id,pl.name,pl.duration_label,pl.price,pl.compare_price,
      CASE WHEN ?='automatic' THEN (SELECT COUNT(*) FROM product_inventory i WHERE i.plan_id=pl.id AND i.status='available') ELSE pl.stock_limit END stock
     FROM product_plans pl WHERE pl.product_id=? AND pl.status='active' ORDER BY pl.sort_order, pl.price`).bind(p.delivery_type, p.id).all<any>();
  const related = await c.env.DB.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND c.slug=? AND p.id<>? ORDER BY p.sales_count DESC LIMIT 4`).bind(p.category_slug, p.id).all();
  const reviews = await c.env.DB.prepare(`SELECT r.id, r.rating, r.body, r.created_at, u.name FROM product_reviews r JOIN users u ON u.id=r.user_id WHERE r.product_id=? AND r.status='published' ORDER BY r.created_at DESC LIMIT 10`).bind(p.id).all<any>();
  return c.json({
    ...card(p), description: full.description, features: JSON.parse(full.features), inputFields: JSON.parse(full.input_fields), terms: full.terms,
    refundEligible: !!full.refund_eligible, refundPolicy: full.refund_policy, seoTitle: full.seo_title, seoDescription: full.seo_description,
    plans: plans.results.map((x) => ({ id: x.id, name: x.name, duration: x.duration_label, price: x.price, comparePrice: x.compare_price, inStock: x.stock == null || x.stock > 0, stock: x.stock })),
    related: related.results.map(card),
    reviews: reviews.results.map((r) => ({ id: r.id, rating: r.rating, body: r.body, author: shortName(r.name), createdAt: r.created_at })),
  });
});

/** "Ali Khan" -> "Ali K." so reviews never expose full names. */
const shortName = (n: string) => { const w = n.trim().split(/\s+/); return w.length > 1 ? `${w[0]} ${w[w.length - 1][0].toUpperCase()}.` : w[0]; };

/** Cart suggestions: what other customers bought together with these plans, topped up with best sellers from the same categories. */
pub.get('/suggestions', async (c) => {
  const q = parse(z.object({ plans: z.string().max(1200).default('') }), c.req.query());
  const plans = [...new Set(q.plans.split(',').map((x) => x.trim()).filter(Boolean))].slice(0, 20);
  if (!plans.length) return c.json([]);
  const ph = plans.map(() => '?').join(',');
  const inCart = await c.env.DB.prepare(`SELECT DISTINCT product_id FROM product_plans WHERE id IN (${ph})`).bind(...plans).all<any>();
  const pids = inCart.results.map((x) => x.product_id as string); if (!pids.length) return c.json([]);
  const pp = pids.map(() => '?').join(',');
  const together = await c.env.DB.prepare(
    `SELECT b.product_id id, COUNT(DISTINCT b.order_id) n FROM order_items a JOIN order_items b ON b.order_id=a.order_id AND b.product_id<>a.product_id
     WHERE a.product_id IN (${pp}) AND b.product_id NOT IN (${pp}) AND b.status IN ('processing','completed') GROUP BY b.product_id ORDER BY n DESC LIMIT 4`).bind(...pids, ...pids).all<any>();
  const ids = together.results.map((x) => x.id as string);
  if (ids.length < 4) {
    const fill = await c.env.DB.prepare(
      `SELECT p.id FROM products p JOIN product_categories c ON c.id=p.category_id WHERE ${WHERE_LIVE} AND p.id NOT IN (${pp})
       ORDER BY (p.category_id IN (SELECT category_id FROM products WHERE id IN (${pp}))) DESC, p.sales_count DESC LIMIT ?`).bind(...pids, ...pids, 4 - ids.length + ids.length).all<any>();
    for (const x of fill.results) if (ids.length < 4 && !ids.includes(x.id)) ids.push(x.id);
  }
  if (!ids.length) return c.json([]);
  const rows = await c.env.DB.prepare(`${CARD_SQL} WHERE ${WHERE_LIVE} AND p.id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all();
  const order = new Map(ids.map((id, i) => [id, i]));
  return c.json(rows.results.sort((a: any, b: any) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)).map(card));
});

/** Active combo offers, so the cart can say "add X to save Y%". */
pub.get('/bundles', async (c) => {
  const r = await c.env.DB.prepare(
    `SELECT b.id, b.name, b.discount_percent pct, p.id product_id, p.slug, p.name product_name FROM bundles b JOIN bundle_products bp ON bp.bundle_id=b.id JOIN products p ON p.id=bp.product_id
     WHERE b.active=1 AND p.status='active' ORDER BY b.created_at, b.id`).all<any>();
  const m = new Map<string, any>();
  for (const x of r.results) (m.get(x.id) ?? m.set(x.id, { id: x.id, name: x.name, percent: x.pct, products: [] }).get(x.id)).products.push({ id: x.product_id, slug: x.slug, name: x.product_name });
  return c.json([...m.values()].filter((b) => b.products.length >= 2));
});

pub.get('/pages/:slug', async (c) => {
  const p = await c.env.DB.prepare('SELECT slug,title,body,updated_at FROM cms_pages WHERE slug=? AND published=1').bind(c.req.param('slug')).first();
  if (!p) throw notFound('Page not found');
  return c.json(p);
});
pub.get('/faqs', async (c) => c.json((await c.env.DB.prepare('SELECT id,question,answer FROM faqs WHERE active=1 ORDER BY sort_order').all()).results));

/** Public order tracking: needs both order number and the account email. Never returns delivery content. */
pub.post('/track', async (c) => {
  const i = await body(c, z.object({ orderNo: z.string().trim().toUpperCase().min(4).max(20), email: z.string().trim().toLowerCase().email() }));
  await rateLimit(c.env, `track:${c.get('ip')}`, 20, 900);
  const o = await c.env.DB.prepare('SELECT o.id,o.order_no,o.status,o.total,o.created_at FROM orders o JOIN users u ON u.id=o.user_id WHERE o.order_no=? AND u.email=?').bind(i.orderNo, i.email).first<any>();
  if (!o) throw notFound('No order found with those details');
  const events = await c.env.DB.prepare("SELECT kind,message,created_at FROM order_events WHERE order_id=? AND kind<>'refund_requested' ORDER BY created_at").bind(o.id).all();
  const items = await c.env.DB.prepare('SELECT product_name,plan_name,status FROM order_items WHERE order_id=?').bind(o.id).all();
  return c.json({ orderNo: o.order_no, status: o.status, total: o.total, createdAt: o.created_at, items: items.results, events: events.results });
});

pub.post('/quote', requireAuth, async (c) => {
  const i = await body(c, z.object({ items: z.array(z.object({ planId: z.string(), input: z.record(z.string()).optional() })).min(1).max(20), couponCode: z.string().max(40).optional().nullable() }));
  const q = await quote(c.env, c.get('user')!.id, i.items, i.couponCode);
  const bal = await c.env.DB.prepare('SELECT balance FROM wallet_accounts WHERE user_id=?').bind(c.get('user')!.id).first<any>();
  return c.json({ subtotal: q.subtotal, discount: q.discount, couponDiscount: q.couponDiscount, bundleDiscount: q.bundleDiscount, bundle: q.bundle ? { name: q.bundle.name, discount: q.bundle.discount } : null, total: q.total, balance: bal?.balance ?? 0, coupon: q.coupon?.code ?? null });
});

/** Payment methods customers may use (public details only). */
pub.get('/payment-methods', async (c) => {
  const s = await getSettings(c.env); const u = c.get('user'); const online = onlineMethods(c.env, s, u);
  return c.json((await c.env.DB.prepare("SELECT code,name,type,account_title,account_number,instructions,min_amount,max_amount,logo_key,qr_key,bank_name,iban,brand_color FROM payment_methods WHERE enabled=1 ORDER BY sort_order, name").all<any>()).results
    .map((m) => ({ code: m.code, name: m.name, type: m.type, accountTitle: m.account_title, accountNumber: m.account_number, instructions: m.instructions, minAmount: m.min_amount, maxAmount: m.max_amount,
      logoUrl: m.logo_key ? `/files/${m.logo_key}` : null, qrUrl: m.qr_key ? `/files/${m.qr_key}` : null, bankName: m.bank_name, iban: m.iban, color: m.brand_color,
      online: online.has(m.code), onlineMin: onlineMin(s, u, m.min_amount) })));
});
