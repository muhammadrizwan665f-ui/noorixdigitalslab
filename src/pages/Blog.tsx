import { useEffect, useState } from 'react';
import { Link } from '../lib/router';
import { useApi, useApp } from '../lib/store';
import { useSeo, useNoindex } from '../lib/seo';
import { POST_META } from '../content/blog_meta';
import { loadPost } from '../content/blog_load';
import { TOPICS, inline, type Block, type Post, type Topic } from '../content/blog_types';
import { ProductCard } from '../components/ProductCard';
import { ErrorBox, Loading } from '../components/ui';
import { waLink } from '../lib/format';

const Crumbs = ({ items }: { items: [string, string?][] }) => (
  <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">{items.map(([l, to], i) => <span key={l}>{i > 0 && ' / '}{to ? <Link to={to} className="hover:text-brand">{l}</Link> : <span className="text-slate-700">{l}</span>}</span>)}</nav>
);
const Rich = ({ t }: { t: string }) => <>{inline(t).map((x, i) => (x.to ? <Link key={i} to={x.to} className="text-brand underline underline-offset-2">{x.t}</Link> : x.b ? <strong key={i} className="font-semibold text-navy-900">{x.t}</strong> : x.t))}</>;
const render = (b: Block, i: number) => 'h2' in b ? <h2 key={i} className="mb-2 mt-8 text-xl font-bold text-navy-900"><Rich t={b.h2} /></h2>
  : 'h3' in b ? <h3 key={i} className="mb-1 mt-5 font-bold text-navy-900"><Rich t={b.h3} /></h3>
  : 'p' in b ? <p key={i} className="mt-3 leading-relaxed text-slate-700"><Rich t={b.p} /></p>
  : 'ul' in b ? <ul key={i} className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">{b.ul.map((x) => <li key={x}><Rich t={x} /></li>)}</ul>
  : <ol key={i} className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-700">{b.ol.map((x) => <li key={x}><Rich t={x} /></li>)}</ol>;

export function BlogIndex() {
  const { brand } = useApp();
  const [topic, setTopic] = useState<Topic | ''>(''); const [q, setQ] = useState(''); const [show, setShow] = useState(18);
  useSeo(`Blog — Guides to Digital Tools and Subscriptions | ${brand.name}`, `Practical guides on paying online, streaming, AI tools, design, security and small business, written by the ${brand.name} team.`);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = POST_META.filter((p) => (!topic || p.topic === topic) && words.every((w) => `${p.title} ${p.description}`.toLowerCase().includes(w)));
  const pick = (t: Topic | '') => { setTopic(t); setShow(18); };
  return <div className="container-x py-10"><Crumbs items={[['Home', '/'], ['Blog']]} />
    <h1 className="text-2xl font-bold sm:text-3xl">{brand.name} Blog</h1><p className="mt-2 max-w-2xl text-slate-600">Practical guides to paying online, streaming, AI tools, design, security and running a small business.</p>
    <input type="search" className="input mt-5 max-w-md" placeholder="Search guides" aria-label="Search guides" value={q} onChange={(e) => { setQ(e.target.value); setShow(18); }} />
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Topics">{([['', 'All'], ...Object.entries(TOPICS)] as [Topic | '', string][]).map(([k, l]) => <button key={k} type="button" aria-pressed={topic === k} onClick={() => pick(k)} className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${topic === k ? 'border-brand bg-brand text-white' : 'border-line hover:border-brand hover:text-brand'}`}>{l}</button>)}</div>
    {list.length === 0 && <p className="card mt-6 p-6 text-slate-600">No guide matches that search. Try one word, or choose another topic.</p>}
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, show).map((p) => <article key={p.slug} className="card relative flex flex-col p-5 hover:border-brand"><p className="text-xs font-semibold text-brand">{TOPICS[p.topic]}</p><h2 className="mt-1 font-bold leading-snug"><Link to={`/blog/${p.slug}`} className="hover:text-brand after:absolute after:inset-0">{p.title}</Link></h2><p className="mt-2 text-sm text-slate-600">{p.description}</p><p className="mt-auto pt-3 text-xs text-slate-500">{p.minutes} min read</p></article>)}</div>
    {list.length > show && <div className="mt-6 text-center"><button type="button" className="btn-outline" onClick={() => setShow(show + 18)}>Show more guides</button></div>}</div>;
}

export function BlogPost({ slug }: { slug: string }) {
  const { brand, settings } = useApp(); const meta = POST_META.find((p) => p.slug === slug);
  const [post, setPost] = useState<Post | null>(null); const [err, setErr] = useState(false); const [tryNo, setTry] = useState(0);
  useEffect(() => { let live = true; setErr(false); setPost(null); loadPost(slug).then((p) => live && setPost(p)).catch(() => live && setErr(true)); return () => { live = false; }; }, [slug, tryNo]);
  const shop = useApi<any[]>(meta?.shop ? `/public/shop?slugs=${encodeURIComponent((meta.shop.products ?? []).join(','))}${meta.shop.category ? `&category=${meta.shop.category}` : ''}` : null);
  useSeo(meta ? `${meta.title} | ${brand.name}` : `Article not found — ${brand.name}`, meta?.description);
  useNoindex(!meta);
  if (!meta) return <div className="container-x py-20 text-center"><h1 className="text-3xl font-extrabold">Article not found</h1><Link to="/blog" className="btn-primary mt-6">All articles</Link></div>;
  const next = (post?.more ?? []).map((s) => POST_META.find((p) => p.slug === s)).filter((p) => !!p);
  return <div className="container-x py-10"><div className="mx-auto max-w-3xl"><Crumbs items={[['Home', '/'], ['Blog', '/blog'], [meta.title]]} />
    <article><h1 className="text-2xl font-bold sm:text-4xl">{meta.title}</h1><p className="mt-2 text-sm text-slate-500">Updated {meta.updated} · {meta.minutes} min read · By the {brand.name} team</p>
      {err ? <div className="mt-6"><ErrorBox message="This article could not be loaded." retry={() => setTry(tryNo + 1)} /></div> : post ? post.body.map(render) : <Loading />}</article></div>
    {post && <>
      {shop.data && shop.data.length > 0 && <section className="mx-auto mt-12 max-w-5xl"><h2 className="mb-1 text-xl font-bold">Related products on {brand.name}</h2><p className="mb-4 text-sm text-slate-600">Compare the plans, or <a href={waLink(settings.whatsapp, `Hello ${brand.name}, I read "${meta.title}" and have a question`)} target="_blank" rel="noopener noreferrer" className="text-brand underline">ask us on WhatsApp</a> before you order.</p><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{shop.data.map((p) => <ProductCard key={p.id} p={p} />)}</div></section>}
      {(next.length > 0 || post.related.length > 0) && <aside className="card mx-auto mt-8 max-w-3xl p-5"><h2 className="font-bold">Read next</h2><ul className="mt-2 space-y-2 text-sm">{next.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className="text-brand hover:underline">{p.title}</Link></li>)}{post.related.map((r) => <li key={r.to}><Link to={r.to} className="text-brand hover:underline">{r.label}</Link></li>)}</ul></aside>}
    </>}</div>;
}
