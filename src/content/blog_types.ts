/** Text may contain **bold** and internal links written as [label](/path). */
export type Block = { h2: string } | { h3: string } | { p: string } | { ul: string[] } | { ol: string[] };
export type Topic = 'payments' | 'streaming' | 'ai' | 'creative' | 'security' | 'mobile' | 'business';
export interface Post {
  slug: string; title: string; description: string; published: string; updated: string; minutes: number; topic: Topic; body: Block[];
  /** Extra links shown under the article. */
  related: { to: string; label: string }[];
  /** Slugs of other articles to read next. */
  more?: string[];
  /** What to show from the store: named products first, topped up from the category. Hidden products simply do not appear. */
  shop?: { category?: string; products?: string[] };
}
/** The part of an article the list page needs; the full text is loaded only when an article is opened. */
export type PostMeta = Pick<Post, 'slug' | 'title' | 'description' | 'updated' | 'minutes' | 'topic' | 'shop'> & { file: string };

/** Guides to show next to a product or category: written about that product first, then about its category. */
export function guidesFor<T extends Pick<Post, 'slug' | 'shop'>>(posts: T[], q: { category?: string; product?: string }, limit = 3): T[] {
  const hit = q.product ? posts.filter((p) => p.shop?.products?.includes(q.product!)) : [];
  const cat = q.category ? posts.filter((p) => p.shop?.category === q.category && !hit.includes(p)) : [];
  return [...hit, ...cat].slice(0, limit);
}
/** Shown on the home page: the questions a first-time visitor has. */
export const HOME_GUIDES = ['pay-online-in-pakistan-without-credit-card', 'shared-private-or-own-account-subscriptions', 'how-to-spot-a-fake-online-store'];

export const TOPICS: Record<Topic, string> = {
  payments: 'Payments and safe buying', streaming: 'Streaming and music', ai: 'AI tools', creative: 'Design and video',
  security: 'VPN and security', mobile: 'Mobile and gaming', business: 'Business and websites',
};

/** Small, strict text format for articles: "## heading", "### heading", "- item", "1. item" and paragraphs separated by blank lines. */
export function md(src: string): Block[] {
  const out: Block[] = [];
  for (const chunk of src.trim().split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map((l) => l.trim()).filter(Boolean);
    while (lines.length) {
      if (lines[0].startsWith('### ')) out.push({ h3: lines.shift()!.slice(4) });
      else if (lines[0].startsWith('## ')) out.push({ h2: lines.shift()!.slice(3) });
      else {
        const kind = (l: string) => (l.startsWith('- ') ? 'ul' : /^\d+\. /.test(l) ? 'ol' : 'p');
        const k = kind(lines[0]); const take: string[] = [];
        while (lines.length && kind(lines[0]) === k && !lines[0].startsWith('##')) take.push(lines.shift()!);
        if (k === 'ul') out.push({ ul: take.map((l) => l.slice(2)) });
        else if (k === 'ol') out.push({ ol: take.map((l) => l.replace(/^\d+\. /, '')) });
        else out.push({ p: take.join(' ') });
      }
    }
  }
  return out;
}

export type Inline = { t: string; to?: string; b?: boolean };
export function inline(s: string): Inline[] {
  const out: Inline[] = []; let i = 0;
  for (const m of s.matchAll(/\[([^\]]+)\]\((\/[^)\s]*)\)|\*\*([^*]+)\*\*/g)) {
    if (m.index! > i) out.push({ t: s.slice(i, m.index) });
    out.push(m[1] ? { t: m[1], to: m[2] } : { t: m[3], b: true }); i = m.index! + m[0].length;
  }
  if (i < s.length) out.push({ t: s.slice(i) });
  return out;
}
export const blockText = (b: Block) => ('h2' in b ? b.h2 : 'h3' in b ? b.h3 : 'p' in b ? b.p : 'ul' in b ? b.ul.join(' ') : b.ol.join(' '));
export const wordCount = (b: Block[]) => b.map(blockText).join(' ').split(/\s+/).filter(Boolean).length;

type Draft = Omit<Post, 'body' | 'minutes' | 'published' | 'updated' | 'related' | 'topic'> & { body: string; published?: string; updated?: string; topic?: Topic };
/** Builds one topic file's articles from drafts. */
export const articles = (topic: Topic, drafts: Draft[]): Post[] => drafts.map((d) => {
  const body = md(d.body); const published = d.published ?? '2026-12-25';
  return { ...d, topic: d.topic ?? topic, body, published, updated: d.updated ?? published, minutes: Math.max(2, Math.round(wordCount(body) / 200)), related: [] };
});
