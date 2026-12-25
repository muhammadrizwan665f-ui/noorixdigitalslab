import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../worker/index';
import { Client, makeEnv, newStaff } from './helpers/app';
import { POSTS } from '../src/content/blog';
import { readFileSync } from 'node:fs';
import { resetTemplateCache } from '../worker/seo';

const TEMPLATE = '<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>old</title><meta name="description" content="old" /><link rel="canonical" href="https://old/" /><meta property="og:title" content="old" /><script type="application/ld+json">{"old":1}</script></head><body><div id="root"></div><script type="module" src="/assets/x.js"></script></body></html>';
async function setup() {
  const env = makeEnv({ SITE_URL: 'https://bmart.store', ASSETS: { fetch: async () => new Response(TEMPLATE, { headers: { 'content-type': 'text/html' } }) } });
  const app = createApp(); const admin = await newStaff(app, env, ['root']);
  const c = await admin.post('/api/admin/products', { name: 'Real Tool', shortDescription: 'A real tool for testing.', description: 'Longer original description of the tool.', categoryId: 'cat_ai-tools', status: 'active', deliveryType: 'manual', plans: [{ name: 'Monthly', price: 150000 }, { name: 'Yearly', price: 1200000 }] });
  assert.equal(c.status, 201);
  const slug = (await env.DB.prepare('SELECT slug FROM products WHERE id=?').bind(c.json.id).first()).slug as string; assert.match(slug, /^real-tool/);
  return { env, app, admin, slug, get: (p: string, init?: RequestInit) => app.fetch(new Request('https://bmart.store' + p, init), env) };
}
const ld = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const meta = (html: string, name: string) => new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(html)?.[1];
const canonical = (html: string) => /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];

test('homepage: own title/description, canonical, OG/Twitter, valid Organization + WebSite JSON-LD, crawlable H1 and links', async () => {
  const { get } = await setup(); const r = await get('/'); const h = await r.text();
  assert.equal(r.status, 200); assert.match(h, /<title>B-MART|<title>NOORIX/); assert.ok(!h.includes('>old<') && !h.includes('"old"'), 'template metadata is replaced, not duplicated');
  assert.equal(canonical(h), 'https://bmart.store/'); assert.equal(meta(h, 'robots'), 'index,follow');
  assert.ok(meta(h, 'description')!.length > 50 && meta(h, 'description')!.length <= 165); assert.ok(meta(h, 'og:title') && meta(h, 'twitter:card') === 'summary_large_image' && meta(h, 'og:image')!.startsWith('https://bmart.store/'));
  const types = ld(h).map((x) => x['@type']); assert.ok(types.includes('Organization') && types.includes('WebSite'));
  assert.equal((h.match(/<h1>/g) ?? []).length, 1); assert.match(h, /href="\/category\/ai-tools"/); assert.match(h, /href="\/products\/real-tool/);
});

test('product page: unique head, Product + Offer JSON-LD from real plan data, breadcrumbs, no invented reviews/ratings', async () => {
  const { get, slug } = await setup(); const r = await get('/products/' + slug); const h = await r.text();
  assert.equal(r.status, 200); assert.equal(canonical(h), `https://bmart.store/products/${slug}`); assert.equal(meta(h, 'robots'), 'index,follow');
  assert.match(h, /<title>Real Tool — Buy Online \| /); assert.match(meta(h, 'description')!, /From US\$5\.17/);
  const p = ld(h).find((x) => x['@type'] === 'Product'); assert.ok(p); assert.equal(p.name, 'Real Tool');
  assert.equal(p.offers['@type'], 'AggregateOffer'); assert.equal(p.offers.lowPrice, '5.17'); assert.equal(p.offers.highPrice, '41.38'); assert.equal(p.offers.priceCurrency, 'USD'); assert.equal(p.offers.offerCount, 2); assert.equal(p.offers.availability, 'https://schema.org/InStock');
  const bc = ld(h).find((x) => x['@type'] === 'BreadcrumbList'); assert.deepEqual(bc.itemListElement.map((i: any) => i.item), ['https://bmart.store/', 'https://bmart.store/products', 'https://bmart.store/category/ai-tools', `https://bmart.store/products/${slug}`]);
  assert.ok(!/aggregateRating|"review"|ratingValue|reviewCount/i.test(h), 'no fabricated rating or review data');
  assert.match(h, /<h1>Real Tool<\/h1>/); assert.match(h, /Monthly[^<]*US\$5\.17/);
});

test('demo/seeded products are noindex and carry no Product schema; unknown products and pages are real 404s', async () => {
  const { get } = await setup(); const d = await (await get('/products/netflix')).text();
  assert.equal(meta(d, 'robots'), 'noindex,follow'); assert.ok(!ld(d).some((x) => x['@type'] === 'Product'));
  for (const p of ['/products/does-not-exist', '/category/nope', '/blog/nope', '/page/nope', '/totally/unknown']) { const r = await get(p); assert.equal(r.status, 404, p); assert.match(await r.text(), /noindex,nofollow/); }
});

test('private pages are noindex (meta + X-Robots-Tag) and never server-rendered with data', async () => {
  const { get } = await setup();
  for (const p of ['/login', '/register', '/cart', '/dashboard', '/dashboard/wallet', '/admin', '/admin/orders', '/forgot-password', '/reset-password', '/verify-email', '/track-order']) {
    const r = await get(p); const h = await r.text(); assert.equal(r.status, 200, p); assert.equal(meta(h, 'robots'), 'noindex,nofollow', p); assert.match(r.headers.get('x-robots-tag') ?? '', /noindex/, p); assert.equal(r.headers.get('cache-control'), 'no-store');
  }
});

test('duplicate-content handling: category query redirects, filters noindex, trailing slash and www redirect to the preferred domain', async () => {
  const { get } = await setup();
  const r1 = await get('/products?category=ai-tools', { redirect: 'manual' }); assert.equal(r1.status, 301); assert.equal(r1.headers.get('location'), 'https://bmart.store/category/ai-tools');
  const f = await (await get('/products?sort=price_asc&page=2')).text(); assert.equal(canonical(f), 'https://bmart.store/products'); assert.equal(meta(f, 'robots'), 'noindex,follow');
  const s = await (await get('/products?q=netflix')).text(); assert.equal(meta(s, 'robots'), 'noindex,follow');
  const r2 = await get('/products/', { redirect: 'manual' }); assert.equal(r2.status, 301); assert.equal(r2.headers.get('location'), '/products');
  const www = await createApp().fetch(new Request('https://www.bmart.store/products/abc?x=1'), makeEnv({ SITE_URL: 'https://bmart.store' })); assert.equal(www.status, 301); assert.equal(www.headers.get('location'), 'https://bmart.store/products/abc?x=1');
  const cat = await (await get('/category/ai-tools')).text(); assert.equal(canonical(cat), 'https://bmart.store/category/ai-tools'); assert.match(cat, /<h1>AI Tools/); assert.match(cat, /Before you buy/);
});

test('sitemap.xml: only canonical, public, indexable, live URLs; robots.txt blocks private areas and points to the sitemap', async () => {
  const { get, admin } = await setup();
  const hidden = await admin.post('/api/admin/products', { name: 'Hidden Draft', categoryId: 'cat_ai-tools', status: 'draft', deliveryType: 'manual', plans: [{ name: 'M', price: 5000 }] }); assert.equal(hidden.status, 201);
  const sm = await (await get('/sitemap.xml')).text(); const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes('https://bmart.store/') && locs.some((u) => u.startsWith('https://bmart.store/products/real-tool')) && locs.includes('https://bmart.store/category/ai-tools') && locs.includes('https://bmart.store/blog'));
  for (const u of locs) { assert.ok(u.startsWith('https://bmart.store/'), u); assert.ok(!/[?#]/.test(u), 'no query URLs: ' + u); assert.ok(!/\/(admin|dashboard|cart|login|register|track-order)/.test(u), u); }
  assert.ok(!locs.some((u) => /netflix|hidden-draft/.test(u)), 'demo and draft products excluded');
  for (const p of POSTS) assert.ok(locs.includes(`https://bmart.store/blog/${p.slug}`));
  assert.equal(new Set(locs).size, locs.length, 'no duplicate URLs');
  for (const u of locs) { const path = u.replace('https://bmart.store', ''); const r = await get(path); assert.equal(r.status, 200, 'sitemap URL must return 200: ' + path); assert.match(await r.text(), /content="index,follow"/, path); }
  const rb = await (await get('/robots.txt')).text(); assert.match(rb, /Disallow: \/admin/); assert.match(rb, /Disallow: \/dashboard/); assert.match(rb, /Disallow: \/api\//); assert.match(rb, /Sitemap: https:\/\/bmart\.store\/sitemap\.xml/); assert.ok(!/^Disallow: \/$/m.test(rb));
});

test('Search Console verification file path is passed through to static assets, not treated as an app route', async () => {
  const env = makeEnv({ SITE_URL: 'https://bmart.store', ASSETS: { fetch: async (r: Request) => new Response('google-site-verification: x', { status: /google/.test(r.url) ? 200 : 404 }) } });
  for (const p of ['/google69b7376fbb088ee3.html', '/google69b7376fbb088ee3']) { const r = await createApp().fetch(new Request('https://bmart.store' + p), env); assert.equal(r.status, 200, p); assert.match(await r.text(), /google-site-verification/); }
});

test('blog: list + articles with BlogPosting schema, breadcrumbs and canonical', async () => {
  const { get } = await setup(); const list = await (await get('/blog')).text(); assert.equal(canonical(list), 'https://bmart.store/blog'); for (const p of POSTS) assert.match(list, new RegExp(`/blog/${p.slug}`));
  const h = await (await get(`/blog/${POSTS[0].slug}`)).text(); const a = ld(h).find((x) => x['@type'] === 'BlogPosting'); assert.equal(a.headline, POSTS[0].title); assert.equal(a.datePublished, POSTS[0].published); assert.equal(meta(h, 'og:type'), 'article'); assert.match(h, new RegExp('<h1>' + POSTS[0].title.slice(0, 20).replace(/[()]/g, '.')));
});

test('user-controlled text cannot break out of HTML or JSON-LD', async () => {
  const { get, admin } = await setup();
  const r = await admin.post('/api/admin/products', { name: 'Evil </script><img src=x onerror=alert(1)>', shortDescription: '"><script>alert(2)</script>', categoryId: 'cat_ai-tools', status: 'active', deliveryType: 'manual', plans: [{ name: 'M', price: 5000 }] });
  assert.equal(r.status, 201); const slug = (await admin.get('/api/admin/products')).json; void slug;
  const sm = await (await get('/sitemap.xml')).text(); const loc = [...sm.matchAll(/products\/(evil[^<]*)</g)][0]?.[1]; assert.ok(loc);
  const h = await (await get('/products/' + loc)).text();
  assert.ok(!h.includes('<img src=x') && !h.includes('<script>alert'), 'raw markup never appears'); assert.equal((h.match(/<\/script>/g) ?? []).length, (h.match(/<script/g) ?? []).length, 'script tags stay balanced'); ld(h);
});

test('Google Tag Manager: exactly one head script and one noscript iframe (right after <body>) on public, private and 404 pages', async () => {
  const real = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const env = makeEnv({ SITE_URL: 'https://bmart.store', ASSETS: { fetch: async () => new Response(real, { headers: { 'content-type': 'text/html' } }) } });
  const app = createApp(); resetTemplateCache();
  for (const p of ['/', '/products', '/category/ai-tools', '/blog', '/login', '/dashboard', '/nope']) {
    const h = await (await app.fetch(new Request('https://bmart.store' + p), env)).text();
    assert.equal((h.match(/googletagmanager\.com\/gtm\.js\?id=/g) ?? []).length, 1, 'one GTM script on ' + p);
    assert.equal((h.match(/googletagmanager\.com\/ns\.html\?id=GTM-TVLLGQ36/g) ?? []).length, 1, 'one noscript iframe on ' + p);
    assert.match(h, /'dataLayer','GTM-TVLLGQ36'/); assert.ok(h.indexOf('gtm.js') < h.indexOf('<title>'), 'GTM is high in <head>');
    assert.match(h, /<body>\s*<!-- Google Tag Manager \(noscript\) -->\s*<noscript><iframe src="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-TVLLGQ36"/);
  }
});

test('international SEO: worldwide copy, en_US locale, hreflang, geo hint, verification tags, real ratings only', async () => {
  const { get, slug } = await setup();
  const home = await (await get('/')).text();
  assert.match(home, /Worldwide/); assert.ok(!/in Pakistan/.test(meta(home, 'description')!)); assert.match(home, /og:locale" content="en_US"/);
  assert.match(home, /rel="alternate" hreflang="x-default" href="https:\/\/bmart\.store\/"/);
  assert.ok(ld(home).some((x) => x['@type'] === 'Organization' && x.areaServed === 'Worldwide'));
  const priv = await (await get('/login')).text(); assert.ok(!/hreflang/.test(priv), 'no hreflang on noindex pages');
  assert.ok(!/window\.__GEO/.test(home));            // no country header in tests
  const p = await (await get('/products/' + slug)).text(); assert.ok(!/ratingValue/.test(p));
});

test('article page: inline links, bold text, live products from the store and next articles are in the HTML; hidden products are not', async () => {
  const { env, get, slug } = await setup(); const p = POSTS.find((x) => x.shop?.category === 'ai-tools' && x.more)!;
  const h = await (await get(`/blog/${p.slug}`)).text();
  assert.match(h, new RegExp(`href="/products/${slug}"`)); assert.match(h, /<strong>/); assert.match(h, /<h2>Read next<\/h2>/); for (const m of p.more!) assert.match(h, new RegExp(`href="/blog/${m}"`));
  assert.ok(!/\*\*|\]\(\//.test(h)); assert.equal(meta(h, 'description'), p.description.replace(/&/g, '&amp;').replace(/"/g, '&quot;'));
  const api = await (await get(`/api/public/shop?slugs=nope,${slug}&category=ai-tools`)).json() as any[]; assert.equal(api[0].slug, slug); assert.equal(new Set(api.map((x) => x.id)).size, api.length);
  await env.DB.prepare("UPDATE products SET status='hidden' WHERE slug=?").bind(slug).run().catch(() => env.DB.prepare("UPDATE products SET status='draft' WHERE slug=?").bind(slug).run());
  assert.doesNotMatch(await (await get(`/blog/${p.slug}`)).text(), new RegExp(`href="/products/${slug}"`));
});
test('product, category and home pages link to guides; Google may load the public API it needs to render pages, but not list it', async () => {
  const { get, slug } = await setup();
  assert.match(await (await get(`/products/${slug}`)).text(), /<h2>Helpful guides<\/h2><ul><li><a href="\/blog\//); assert.match(await (await get('/category/ai-tools')).text(), /<h2>Guides<\/h2>/); assert.match(await (await get('/')).text(), /href="\/blog\/pay-online-in-pakistan/);
  const rb = await (await get('/robots.txt')).text(); assert.match(rb, /^Allow: \/api\/public\/$/m); assert.match(rb, /^Disallow: \/api\/$/m);
  assert.equal((await get('/api/public/settings')).headers.get('x-robots-tag'), 'noindex');
});
test('Download QR: the image is sent as a file with a safe name, and still opens normally without the option', async () => {
  const { env, get } = await setup(); await env.FILES.put('img/qr1.png', new Uint8Array([137, 80, 78, 71]), { httpMetadata: { contentType: 'image/png' } });
  const d = await get('/files/img/qr1.png?download=' + encodeURIComponent('bmart-Easypaisa"\r\nX: 1-qr')); assert.equal(d.status, 200); assert.equal(d.headers.get('content-disposition'), 'attachment; filename="bmart-easypaisa-x-1-qr.png"');
  assert.equal((await get('/files/img/qr1.png')).headers.get('content-disposition'), null); assert.equal((await get('/files/img/none.png?download=a')).status, 404);
});

test('first screen data is embedded, matches the API, carries no private data and cannot close the script tag', async () => {
  const { env, get, slug } = await setup(); await env.DB.prepare("UPDATE products SET description='x </script><b>y' WHERE slug=?").bind(slug).run();
  const pre = (h: string) => JSON.parse(/<script>window\.__PRE=(.*?)<\/script>/s.exec(h)![1]);
  const h = await (await get(`/products/${slug}`)).text(); const p = pre(h);
  assert.deepEqual(p[`/public/products/${slug}`], await (await get(`/api/public/products/${slug}`)).json()); assert.deepEqual(p['/public/settings'], await (await get('/api/public/settings')).json());
  assert.ok(pre(await (await get('/')).text())['/public/home']);
  const cat = pre(await (await get('/category/ai-tools')).text()); assert.equal(cat['/public/products?sort=popular&page=1&pageSize=12&category=ai-tools'].total, (await (await get('/api/public/products?category=ai-tools')).json() as any).total);
  for (const u of ['/login', '/dashboard', '/nope']) assert.doesNotMatch(await (await get(u)).text(), /__PRE=/);
});
test('category page: ItemList of real products and visible FAQ text', async () => {
  const { get, slug } = await setup(); const h = await (await get('/category/ai-tools')).text(); const l = ld(h).find((x) => x['@type'] === 'ItemList');
  assert.equal(l.itemListElement[0].url, `https://bmart.store/products/${slug}`); assert.match(h, /shared and a private AI plan/);
});
test('IndexNow: submits everything once, then only changes; a refusal is retried', async () => {
  const { submitChangedPages, INDEXNOW_KEY } = await import('../worker/services/indexnow'); const { env, slug, get } = await setup(); const sent: any[] = []; let status = 500;
  assert.equal(await (await get(`/${INDEXNOW_KEY}.txt`)).text(), INDEXNOW_KEY); assert.equal((await get('/none.txt')).status, 200);
  const send = (async (_u: any, i: any) => { sent.push(JSON.parse(i.body)); return new Response(null, { status }); }) as typeof fetch;
  assert.equal(await submitChangedPages(env, send), 0); status = 202; const n = await submitChangedPages(env, send); assert.ok(n > 60); assert.equal(sent[1].host, 'bmart.store'); assert.equal(await submitChangedPages(env, send), 0); assert.equal(sent.length, 2);
  await env.DB.prepare("UPDATE products SET updated_at='2030-01-01T00:00:00.000Z' WHERE slug=?").bind(slug).run(); assert.equal(await submitChangedPages(env, send), 1); assert.deepEqual(sent[2].urlList, [`https://bmart.store/products/${slug}`]);
  assert.equal(await submitChangedPages({ ...env, SITE_URL: 'http://localhost:8788' }, send), 0);
});
