import type { Env } from '../types';
import { buildSitemap } from '../seo/render';

/** Public ownership key for IndexNow (served as /<key>.txt). It is not a secret. */
export const INDEXNOW_KEY = '42d012f203ffae58af124acc2217d269';
const STATE = 'system/indexnow.json';

/**
 * Tells Bing, Yandex and the other IndexNow search engines which pages are new or changed, by comparing the sitemap with the
 * last one that was accepted. Google does not use IndexNow; it reads the sitemap by itself.
 */
export async function submitChangedPages(env: Env, send: typeof fetch = (u, i) => fetch(u, i)): Promise<number> {
  const site = env.SITE_URL.replace(/\/$/, ''); if (!site.startsWith('https://')) return 0;
  const now: Record<string, string> = {};
  for (const m of (await buildSitemap(env)).matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)) now[m[1].replace(/&amp;/g, '&')] = m[2] ?? '';
  const old: Record<string, string> = await env.FILES.get(STATE).then((o) => (o ? new Response(o.body as ReadableStream).json() as Promise<Record<string, string>> : {})).catch(() => ({}));
  const urlList = [...new Set([...Object.keys(now).filter((u) => old[u] !== now[u]), ...Object.keys(old).filter((u) => !(u in now))])].slice(0, 5000);
  if (!urlList.length) return 0;
  const r = await send('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({ host: new URL(site).host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList }) });
  if (r.status !== 200 && r.status !== 202) { console.error('indexnow refused', r.status); return 0; }   // state not saved: tried again next hour
  await env.FILES.put(STATE, JSON.stringify(now), { httpMetadata: { contentType: 'application/json' } });
  console.log('indexnow submitted', urlList.length);
  return urlList.length;
}
