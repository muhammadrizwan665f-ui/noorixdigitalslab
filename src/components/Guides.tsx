import { Link } from '../lib/router';
import { POST_META } from '../content/blog_meta';
import { HOME_GUIDES, guidesFor } from '../content/blog_types';
import { Icon } from './ui';

/** Links to helpful articles beside a product, category or on the home page. Shows nothing when no article fits. Loaded lazily. */
export default function Guides({ category, product, home, title = 'Helpful guides', className = '' }: { category?: string; product?: string; home?: boolean; title?: string; className?: string }) {
  const list = home ? POST_META.filter((p) => HOME_GUIDES.includes(p.slug)) : guidesFor(POST_META, { category, product });
  if (!list.length) return null;
  return <section className={className}><div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">{title}</h2><Link to="/blog" className="whitespace-nowrap text-sm font-semibold text-brand hover:underline">All guides</Link></div>
    <ul className="grid gap-3 md:grid-cols-3">{list.map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className="card flex h-full items-start justify-between gap-3 p-4 hover:border-brand"><span><span className="block text-sm font-semibold leading-snug text-navy-900">{p.title}</span><span className="mt-1 block text-xs text-slate-500">{p.minutes} min read</span></span><Icon name="arrow" className="mt-0.5 h-4 w-4 shrink-0 text-brand" /></Link></li>)}</ul></section>;
}
