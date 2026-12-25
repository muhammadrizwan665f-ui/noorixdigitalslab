import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useNavigate } from '../lib/router';
import { useApi, useApp } from '../lib/store';
import { get } from '../lib/api';
import { Icon, Loading, ErrorBox } from '../components/ui';
import { HeroScene } from '../components/HeroArt';
import { PoweredBy } from '../components/Brand';
import { ProductCard } from '../components/ProductCard';
import { splitName } from '../lib/brand';
import { useIsMobile } from '../lib/useMedia';
import { waLink } from '../lib/format';
import { useSeo } from '../lib/seo';

const Guides = lazy(() => import('../components/Guides'));
const Head = ({ eyebrow, title, sub, to, cta = 'View all' }: { eyebrow?: string; title: React.ReactNode; sub?: string; to?: string; cta?: string }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2 className="text-2xl font-extrabold sm:text-4xl">{title}</h2>{sub && <p className="mt-2 max-w-xl text-sm text-slate-500 sm:text-base">{sub}</p>}</div>
    {to && <Link to={to} className="btn-outline !rounded-full">{cta}<Icon name="arrow" className="h-4 w-4" /></Link>}</div>
);
const Grid = ({ items, cols = 'lg:grid-cols-4' }: { items: any[]; cols?: string }) => <div className={`grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 ${cols}`}>{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>;

/** Every product. On phones it sits right after the hero; on desktop it follows the curated rows. Loads 24 at a time with a "Show more" button. */
function AllProducts({ exclude }: { exclude?: Set<any> }) {
  const [items, setItems] = useState<any[]>([]); const [total, setTotal] = useState(0); const [page, setPage] = useState(1); const [busy, setBusy] = useState(true); const [err, setErr] = useState('');
  useEffect(() => {
    let live = true; setBusy(true); setErr('');
    get<any>(`/public/products?pageSize=24&sort=popular&page=${page}`).then((r) => { if (!live) return; setTotal(r.total); setItems((x) => (page === 1 ? r.items : [...x, ...r.items.filter((n: any) => !x.some((o) => o.id === n.id))])); })
      .catch((e: any) => live && setErr(e.message || 'Could not load products')).finally(() => live && setBusy(false));
    return () => { live = false; };
  }, [page]);
  const shown = exclude ? items.filter((p: any) => !exclude.has(p.id)) : items;
  return (
    <section className="container-x order-2 mt-4 md:order-none md:mt-12" aria-label="All products">
      <div className="mb-3 flex items-end justify-between md:mb-6"><h2 className="text-xl font-extrabold md:text-3xl">All Products{total > 0 && <span className="ml-1.5 text-sm font-semibold text-slate-500">({total})</span>}</h2><Link to="/products" className="text-sm font-semibold text-brand">Search &amp; filters</Link></div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{shown.map((p: any, i: number) => <ProductCard key={p.id} p={p} priority={i < 2} />)}</div>
      {err && <p role="alert" className="mt-3 text-center text-sm text-red-500">{err}</p>}
      {items.length < total && <button type="button" disabled={busy} onClick={() => setPage((x) => x + 1)} className="btn-outline mt-4 w-full justify-center">{busy ? 'Loading…' : exclude ? 'Show more products' : `Show more products (${total - items.length} left)`}</button>}
    </section>
  );
}

export default function Home() {
  const isMobile = useIsMobile(); const { data, error, loading, reload } = useApi<any>('/public/home'); const nav = useNavigate(); const { settings, brand } = useApp(); const [q, setQ] = useState(''); const [slide, setSlide] = useState(0);
  const faqs = useApi<any[]>('/public/faqs');
  useSeo(`${brand.name} — Buy Digital Subscriptions & Software Online, Worldwide`, `Buy streaming, AI tools, software and digital subscriptions from anywhere in the world. Instant delivery, pay with USDT, bank transfer or local wallets. Powered by ${brand.parent}.`.slice(0, 158));
  const n = data?.banners?.length ?? 0;
  useEffect(() => { if (n < 2) return; const t = setInterval(() => setSlide((x) => (x + 1) % n), 7000); return () => clearInterval(t); }, [n]);
  if (loading) return <Loading />; if (error || !data) return <div className="container-x py-10"><ErrorBox message={error || 'Could not load'} retry={reload} /></div>;
  const s = data.settings; const banner = data.banners[slide % Math.max(n, 1)]; const wa = settings.whatsapp || '923154429417';
  const [bA, bB] = splitName(brand.name); const words = brand.tagline.trim().split(/\s+/); const tagLast = words.length > 2 ? words.pop() : ''; const tagHead = words.join(' ');
  const search = (e: React.FormEvent) => { e.preventDefault(); nav(`/products${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); };
  const stage = [...data.trending, ...data.featured, ...data.deals].filter((p: any, i: number, a: any[]) => a.findIndex((x) => x.id === p.id) === i);
  const cats = data.categories as any[];
  // Each product is shown once in the curated rows; the full catalogue below skips the ones already shown.
  const seen = new Set<any>();
  const pick = (list: any[]) => list.filter((p: any) => !seen.has(p.id)).slice(0, 4).map((p: any) => { seen.add(p.id); return p; });
  const trending = pick(data.trending); const deals = pick(data.deals); const featured = pick(data.featured);
  return (
    <div className="flex flex-col md:block">
      <section className="relative order-1 overflow-hidden md:order-none bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950 text-white">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-brand/35 blur-[120px]" aria-hidden="true" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan2/15 blur-[100px]" aria-hidden="true" />
        {n > 1 && <><button aria-label="Previous slide" onClick={() => setSlide((slide + n - 1) % n)} className="absolute left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-brand/40 bg-navy-900/80 hover:bg-brand sm:grid"><Icon name="arrow" className="h-5 w-5 rotate-180" /></button><button aria-label="Next slide" onClick={() => setSlide((slide + 1) % n)} className="absolute right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-brand/40 bg-navy-900/80 hover:bg-brand sm:grid"><Icon name="arrow" className="h-5 w-5" /></button></>}
        <div className="container-x relative grid grid-cols-1 items-center gap-1 py-4 md:gap-6 sm:px-16 md:py-6 lg:grid-cols-[1fr_1fr] lg:py-8">
          <div className="min-w-0 max-md:contents">
            <div className="max-md:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/10 px-4 py-1.5 max-md:hidden text-sm font-semibold text-slate-100"><Icon name="crown" className="h-4 w-4 text-amber-400" />{banner?.title || 'Premium Digital Services'}</span>
            <h1 className="mt-1 !text-white md:mt-4"><span className="block text-5xl font-black italic leading-none tracking-tight sm:text-7xl">{bA && <span className="bg-gradient-to-r from-cyan2 to-brand bg-clip-text text-transparent">{bA}</span>}{bB}</span>
              <span className="mt-1.5 block text-xl font-extrabold italic leading-tight sm:mt-2 sm:text-4xl">{tagHead}{tagLast && <> <span className="bg-gradient-to-r from-cyan2 to-brand bg-clip-text text-transparent">{tagLast}</span></>}</span></h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300 max-md:line-clamp-2 sm:mt-3 sm:text-base">{banner?.subtitle || s.hero_subtitle || 'Get your favourite services at the best prices.'}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 max-md:hidden gap-y-2 text-sm font-semibold text-slate-100">{['Instant delivery', 'Verified payments', 'Support on WhatsApp'].map((t) => <li key={t} className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-brand"><Icon name="check" className="h-3 w-3" /></span>{t}</li>)}</ul>
            </div>
            <div className="min-w-0 max-md:order-3">
            <form onSubmit={search} role="search" className="mt-3 flex md:mt-5 max-w-xl items-center gap-1 rounded-full border border-brand/50 bg-navy-900/80 p-1.5 shadow-[0_0_40px_-10px_rgb(var(--brand)/.6)] backdrop-blur transition focus-within:border-brand">
              <Icon name="search" className="ml-3.5 h-5 w-5 shrink-0 text-slate-300" />
              <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search streaming, AI tools, software…" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none" />
              <button className="btn-primary !rounded-full px-6"><Icon name="search" className="h-4 w-4" />Search</button>
            </form>
            <div className="mt-3 flex gap-2 md:mt-4 md:flex-wrap md:gap-3"><Link to={banner?.cta_url || '/products'} className="btn-primary shine flex-1 whitespace-nowrap !rounded-full px-3 py-2.5 md:flex-none md:px-7 md:py-3">{banner?.cta_label || 'Browse products'}<Icon name="arrow" className="h-4 w-4" /></Link><Link to="/track-order" className="btn flex-1 whitespace-nowrap !rounded-full border border-white/25 px-3 py-2.5 text-white hover:bg-white/10 md:flex-none md:px-7 md:py-3">Track order</Link></div>
            <PoweredBy variant="chip" />
            </div>
            
          </div>
          {!isMobile && <div className="mx-auto w-full max-w-[400px] lg:ml-auto"><HeroScene products={stage} name={brand.name} />{n > 1 && <div className="mt-2 flex justify-center gap-2">{data.banners.map((b: any, i: number) => <button key={b.id} aria-label={`Slide ${i + 1}`} onClick={() => setSlide(i)} className={`h-2.5 rounded-full transition-all ${i === slide % n ? 'w-6 bg-brand' : 'w-2.5 bg-white/30'}`} />)}</div>}</div>}
        </div>
      </section>
      <div className="hero-fade max-md:hidden" aria-hidden="true" />

      {cats.length > 0 && <nav aria-label="Product categories" className="order-3 max-md:hidden md:order-none container-x mt-5"><ul className="flex flex-wrap gap-2">
        {cats.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}`} className="card inline-flex items-center gap-2 !rounded-full px-3.5 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand hover:text-brand"><Icon name={c.icon || 'box'} className="h-4 w-4 text-brand" />{c.name}</Link></li>)}
      </ul></nav>}

      {trending.length > 0 && <section className="order-4 md:order-none container-x mt-8 md:mt-10"><Head eyebrow="Trending now" title="Most popular products" to="/products?flag=trending" /><Grid items={trending} /></section>}

      {deals.length > 0 && <section className="order-4 md:order-none container-x mt-10"><Head eyebrow="Special deals" title="Hot deals" sub="Limited-time prices set by our team." to="/products?flag=deal" cta="See all deals" /><Grid items={deals} /></section>}

      {featured.length > 0 && <section className="order-4 md:order-none container-x mt-10"><Head eyebrow="Hand-picked" title="Featured products" to="/products?flag=featured" /><Grid items={featured} /></section>}

      <AllProducts exclude={isMobile ? undefined : seen} />

      <section className="order-4 max-md:hidden md:order-none container-x mt-16">
        <div className="card grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {[['bolt', 'Instant delivery', 'Automatic products arrive in seconds'], ['shield', 'Secure wallet', 'Every rupee tracked in a ledger'], ['tag', 'Clear pricing', 'Prices shown in PKR, per plan'], ['headset', 'Real support', 'Tickets and WhatsApp'], ['check', 'Verified payments', 'Each deposit is checked by our team']].map(([i, t, d]) => (
            <div key={t} className="flex flex-col items-center gap-1 p-5 text-center"><Icon name={i} className="h-8 w-8 text-brand drop-shadow-[0_0_10px_rgb(var(--brand)/.8)]" /><div className="mt-1 font-bold text-navy-900">{t}</div><div className="text-xs text-slate-500">{d}</div></div>))}
        </div>
      </section>

      <section className="order-4 md:order-none container-x mt-16"><Head eyebrow="How it works" title="Three steps to your first order" />
        <div className="grid gap-4 md:grid-cols-3">
          {[['wallet', 'Add funds', 'Send USDT, bank transfer or a local wallet payment and submit the transaction ID. We verify it and credit your wallet.'], ['cart', 'Pick a product', 'Choose a plan, give us any details we need, and pay from your wallet balance.'], ['bolt', 'Get it delivered', 'Automatic items appear in your dashboard instantly. Manual items are delivered by our team and you are notified.']].map(([ic, t, d], i) => (
            <div key={t} className="card relative p-6"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-glow"><Icon name={ic} /></span><span className="text-5xl font-black text-brand/20">{i + 1}</span></div><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p></div>))}
        </div></section>

      <section className="order-4 md:order-none container-x mt-16"><div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-navy-800 to-navy-950 p-7 sm:p-10">
        <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-brand/30 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div><div className="eyebrow">Security & support</div><h2 className="text-3xl font-extrabold !text-white">Built to be trusted with your money</h2><a href={waLink(wa, `Hello ${brand.name}, I have a question`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 !rounded-full px-6 py-3"><Icon name="whatsapp" className="h-5 w-5" />Talk to us on WhatsApp</a></div>
          <div className="grid gap-3 sm:grid-cols-3">{[['lock', 'Encrypted delivery', 'Logins and keys are stored encrypted and shown only to the buyer.'], ['list', 'Permanent ledger', 'Every wallet credit and debit is recorded and cannot be edited.'], ['headset', 'Human support', 'Open a ticket or message us on WhatsApp for help with any order.']].map(([ic, t, d]) => <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5"><Icon name={ic} className="h-7 w-7 text-cyan2" /><div className="mt-3 font-bold text-white">{t}</div><p className="mt-1 text-sm text-slate-300">{d}</p></div>)}</div>
        </div></div></section>

      <section className="order-4 md:order-none container-x mt-16"><div className="relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 p-5 sm:p-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-4 lg:border-r lg:border-white/10 lg:pr-8"><Icon name="shield" className="h-12 w-12 shrink-0 text-brand drop-shadow-[0_0_14px_rgb(var(--brand)/.9)]" /><div className="text-lg font-bold leading-tight text-white">Safe, verified<br />payments</div></div>
        <div className="grid flex-1 gap-4 sm:grid-cols-3">{[['wallet', 'Secure Payments', 'USDT, bank, local wallets'], ['bolt', 'Instant Activation', 'On automatic products'], ['headset', 'Dedicated Support', 'Tickets and WhatsApp']].map(([ic, t, d]) => <div key={t} className="flex items-center gap-3"><Icon name={ic} className="h-8 w-8 shrink-0 text-cyan2" /><div><div className="text-sm font-bold text-white">{t}</div><div className="text-xs text-slate-400">{d}</div></div></div>)}</div>
        <div className="rounded-2xl bg-gradient-to-r from-brand to-brand-600 px-8 py-3 text-center shadow-glow"><div className="text-xs text-white/80">Powered by</div><div className="text-2xl font-black italic text-white">{brand.name}</div></div>
      </div></section>

      <Suspense fallback={null}><Guides home title="Helpful guides before you buy" className="order-4 md:order-none container-x mt-16" /></Suspense>

      <section className="order-4 md:order-none container-x mt-16" aria-labelledby="about-store">
        <h2 id="about-store" className="text-2xl font-extrabold sm:text-3xl">Buy digital subscriptions online, from anywhere in the world</h2>
        <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>{brand.name} is an online store for digital subscriptions and services. Browse streaming, AI tools, software and other digital products, compare the plans, see every price in US dollars (USDT) or Pakistani rupees and order from your wallet balance. {brand.name} is powered by {brand.parent}.</p>
          <p>Every product page shows the plans, the duration, whether the item is in stock and how it is delivered: instantly for automatic products, or by our team for manual ones. Add funds to your wallet with USDT, bank transfer, Easypaisa or JazzCash, and contact us on WhatsApp or through a support ticket if you need help.</p>
        </div>
        {cats.length > 0 && <><h3 className="mt-6 text-lg font-bold">Popular categories</h3><ul className="mt-2 flex flex-wrap gap-2 text-sm">{cats.map((c) => <li key={c.slug}><Link to={`/category/${c.slug}`} className="inline-block rounded-full border border-line px-3.5 py-1.5 font-medium hover:border-brand hover:text-brand">{c.name}</Link></li>)}</ul></>}
        <p className="mt-4 text-sm text-slate-500">New to digital subscriptions? Read <Link to="/blog/how-digital-subscriptions-work" className="text-brand hover:underline">how digital subscriptions work</Link> and <Link to="/blog/how-to-choose-digital-services-safely" className="text-brand hover:underline">how to choose digital services safely</Link>.</p>
        {faqs.data && faqs.data.length > 0 && <div className="mt-8"><h3 className="text-lg font-bold">Frequently asked questions</h3><div className="mt-3 max-w-3xl space-y-3">{faqs.data.map((f) => <details key={f.id} className="card group p-4"><summary className="cursor-pointer list-none font-semibold text-navy-900">{f.question}</summary><p className="mt-2 text-sm text-slate-600">{f.answer}</p></details>)}</div></div>}
      </section>
    </div>
  );
}
