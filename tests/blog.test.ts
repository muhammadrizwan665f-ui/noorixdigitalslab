import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FILES, HOME_GUIDES, POSTS, TOPICS, blockText, getPost, guidesFor, inline, md, wordCount } from '../src/content/blog';
import { POST_META } from '../src/content/blog_meta';
import { loadPost } from '../src/content/blog_load';

test('articles: unique, complete and with search-friendly lengths', () => {
  assert.ok(POSTS.length >= 61); assert.equal(Object.values(FILES).flat().length, POSTS.length);
  for (const k of ['slug', 'title', 'description'] as const) assert.equal(new Set(POSTS.map((p) => p[k])).size, POSTS.length, `duplicate ${k}`);
  for (const p of POSTS) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/); assert.ok(TOPICS[p.topic], p.slug); assert.ok(p.title.length <= 62, `${p.slug} title ${p.title.length}`);
    assert.ok(p.description.length >= 90 && p.description.length <= 165, `${p.slug} description ${p.description.length}`); assert.match(p.published, /^\d{4}-\d\d-\d\d$/); assert.ok(p.minutes >= 1);
    if (p.more) assert.ok(wordCount(p.body) >= 380, `${p.slug} is thin: ${wordCount(p.body)} words`);
  }
});
test('articles: no paragraph is reused in two articles', () => {
  const seen = new Map<string, string>();
  for (const p of POSTS) for (const b of p.body) { const t = blockText(b); if (t.length < 90) continue; assert.ok(!seen.has(t), `${p.slug} repeats ${seen.get(t)}`); seen.set(t, p.slug); }
});
test('articles: every internal link leads somewhere and no markup is left over', () => {
  const ok = (to: string, from: string) => { const m = to.match(/^\/blog\/(.+)$/); assert.ok(m ? getPost(m[1]) : /^\/(products|support|page\/[a-z]+|category\/[a-z-]+)$/.test(to), `${from} -> ${to}`); };
  for (const p of POSTS) {
    for (const s of p.more ?? []) { assert.ok(getPost(s), `${p.slug} -> ${s}`); assert.notEqual(s, p.slug); }
    p.related.forEach((r) => ok(r.to, p.slug));
    for (const b of p.body) for (const x of inline(blockText(b))) { if (x.to) ok(x.to, p.slug); assert.ok(!/\*\*|\]\(|^#/.test(x.t), `${p.slug}: ${x.t}`); }
  }
  for (const s of HOME_GUIDES) assert.ok(getPost(s), s);
});
test('the light list used by the browser matches the articles (npm run blog:meta)', async () => {
  assert.deepEqual(POST_META.map(({ file, ...m }) => m), POSTS.map((p) => JSON.parse(JSON.stringify({ slug: p.slug, title: p.title, description: p.description, updated: p.updated, minutes: p.minutes, topic: p.topic, shop: p.shop }))));
  for (const p of POSTS) assert.deepEqual((await loadPost(p.slug))?.body, p.body, p.slug);
  assert.equal(await loadPost('nope'), null);
});
test('the browser app never imports the full article collection', () => {
  for (const f of ['src/pages/Blog.tsx', 'src/components/Guides.tsx', 'src/content/blog_load.ts']) assert.doesNotMatch(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), /content\/blog'|from '\.\/blog'/);
});
test('md and inline parse headings, lists, bold and links', () => {
  assert.deepEqual(md('Hi\nthere\n\n## A\n- x\n- y\n\n### B\n1. one\n2. two\nEnd'), [{ p: 'Hi there' }, { h2: 'A' }, { ul: ['x', 'y'] }, { h3: 'B' }, { ol: ['one', 'two'] }, { p: 'End' }]);
  assert.deepEqual(inline('a **b** [c](/d) e'), [{ t: 'a ' }, { t: 'b', b: true }, { t: ' ' }, { t: 'c', to: '/d' }, { t: ' e' }]);
  assert.deepEqual(inline('[x](javascript:alert)'), [{ t: '[x](javascript:alert)' }]);
});
test('guides: the product itself comes first, then its category', () => {
  assert.equal(guidesFor(POSTS, { category: 'design', product: 'canva-pro-a7b0' }, 2).every((p) => p.shop?.products?.includes('canva-pro-a7b0')), true);
  assert.equal(guidesFor(POSTS, { category: 'iptv' }).length, 0);
});
test('the amount to send is in the payment method own currency, in units it can really send', async () => {
  const f = await import('../src/lib/format'); f.setDisplayCurrency('USDT', 290);
  assert.equal(f.sendAmount(20010, { code: 'easypaisa', name: 'Easypaisa' }), 'PKR 201'); assert.equal(f.sendAmount(19900, { code: 'jazzcash', name: 'JazzCash' }), 'PKR 199');
  assert.equal(f.sendAmount(29000, { code: 'binance', name: 'Binance' }), '1.00 USDT'); assert.equal(f.sendAmount(19900, { code: 'bybit', name: 'Bybit' }), '0.69 USDT');
  f.setDisplayCurrency('PKR', 290); assert.equal(f.sendAmount(19900, { code: 'bybit', name: 'Bybit' }), '0.69 USDT');
});
