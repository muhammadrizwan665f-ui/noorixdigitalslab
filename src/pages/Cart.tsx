import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from '../lib/router';
import { useApi, useApp } from '../lib/store';
import { ProductCard } from '../components/ProductCard';
import { addFundsLink } from '../components/Trust';
import { track } from '../lib/track';
import { post, ApiError } from '../lib/api';
import { pkr, uuid } from '../lib/format';
import { Button, Empty, Icon, ProductArt } from '../components/ui';

export default function Cart() {
  const { cart, removeFromCart, setInput, clearCart, me, refresh, toast } = useApp(); const nav = useNavigate();
  const [coupon, setCoupon] = useState(''); const [applied, setApplied] = useState(''); const [quote, setQuote] = useState<any>(null); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [short, setShort] = useState<number | null>(null);
  const idem = useRef(uuid());
  const planKey = cart.map((l) => l.planId).join(',');
  const sug = useApi<any[]>(planKey ? `/public/suggestions?plans=${encodeURIComponent(planKey)}` : null);
  const bundles = useApi<any[]>('/public/bundles');
  const total = cart.reduce((s, l) => s + l.price, 0);
  useEffect(() => {
    if (!me.user || !cart.length) { setQuote(null); return; }
    let live = true;
    post('/public/quote', { items: cart.map((l) => ({ planId: l.planId, input: l.input })), couponCode: applied || null })
      .then((q) => { if (live) { setQuote(q); setErr(''); } }).catch((e: ApiError) => { if (live) { setQuote(null); setErr(e.message); if (applied) setApplied(''); } });
    return () => { live = false; };
  }, [me.user, cart, applied]);
  if (!cart.length) return <div className="container-x py-12"><div className="card"><Empty title="Your cart is empty" hint="Pick something you like and it will show up here." action={<Link to="/products" className="btn-primary">Browse products</Link>} /></div></div>;
  const inCart = new Set(cart.map((l) => l.productId));
  const nudge = (bundles.data ?? []).map((b) => ({ b, have: b.products.filter((x: any) => inCart.has(x.id)), need: b.products.filter((x: any) => !inCart.has(x.id)) })).filter((x) => x.have.length > 0 && x.need.length > 0).sort((a, c) => a.need.length - c.need.length)[0];
  const missing = cart.find((l) => l.inputFields.some((f: any) => f.required && !(l.input[f.key] ?? '').trim()));
  const place = async () => {
    if (!me.user) { nav('/login?next=/cart'); return; }
    if (missing) { setErr(`Please fill in the required details for ${missing.productName}`); return; }
    setBusy(true); setErr(''); setShort(null); track('begin_checkout', { value: (quote?.total ?? total) / 100, items: cart.length });
    try {
      const r = await post('/account/orders', { items: cart.map((l) => ({ planId: l.planId, input: l.input })), couponCode: applied || null, idempotencyKey: idem.current });
      track('purchase', { transaction_id: r.orderNo, value: (quote?.total ?? total) / 100, items: cart.map((l) => ({ item_id: l.productId, item_name: `${l.productName} — ${l.planName}`, price: l.price / 100 })) }); clearCart(); await refresh(); toast('Order placed'); nav(`/dashboard/orders/${r.orderNo}?new=1`);
    } catch (e) { const a = e as ApiError; if (a.code === 'insufficient_funds') setShort(a.extra.shortfall ?? null); setErr(a.message); if (a.code !== 'insufficient_funds' && a.status !== 0) idem.current = uuid(); } finally { setBusy(false); }
  };
  return (
    <div className="container-x py-8"><h1 className="text-2xl font-bold">Checkout</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <div className="card divide-y divide-slate-100">{cart.map((l) => (
            <div key={l.planId} className="p-4"><div className="flex items-center gap-3"><ProductArt name={l.productName} color={l.brandColor} size="h-12 w-12" /><div className="flex-1"><div className="font-semibold">{l.productName}</div><div className="text-sm text-slate-500">{l.planName}</div></div><div className="font-bold">{pkr(l.price)}</div><button aria-label={`Remove ${l.productName}`} className="rounded p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" onClick={() => removeFromCart(l.planId)}><Icon name="trash" className="h-4 w-4" /></button></div>
              {l.inputFields.length > 0 && <div className="mt-3 grid gap-3 sm:grid-cols-2">{l.inputFields.map((f: any) => <label key={f.key} className="block"><span className="label">{f.label}{f.required && ' *'}</span><input className="input" value={l.input[f.key] ?? ''} onChange={(e) => setInput(l.planId, f.key, e.target.value)} /></label>)}</div>}</div>))}</div>
          {nudge && <div className="rounded-xl border border-brand/30 bg-brand-50 p-4 text-sm"><b>{nudge.b.name}:</b> add <Link to={`/products/${nudge.need[0].slug}`} className="font-semibold text-brand underline">{nudge.need.map((x: any) => x.name).join(' + ')}</Link> and save {nudge.b.percent}% on the bundle.</div>}
          {sug.data && sug.data.length > 0 && <div><h2 className="mb-3 font-bold">Customers also buy</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{sug.data.map((p: any) => <ProductCard key={p.id} p={p} compact />)}</div></div>}
          <p className="text-xs text-slate-500">Prices are re-checked on the server when you place the order. Delivery details appear in your dashboard under My Orders.</p>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start"><div className="card space-y-4 p-5"><h2 className="font-bold">Order Summary</h2>
          {me.user && <div className="flex gap-2"><input className="input" placeholder="Coupon code" value={coupon} onChange={(e) => setCoupon(e.target.value)} aria-label="Coupon code" /><button className="btn-outline" onClick={() => setApplied(coupon.trim())}>Apply</button></div>}
          <dl className="space-y-2 text-sm"><div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>{pkr(quote?.subtotal ?? total)}</dd></div>{quote?.bundleDiscount > 0 && <div className="flex justify-between text-emerald-700"><dt>Bundle: {quote.bundle?.name}</dt><dd>−{pkr(quote.bundleDiscount)}</dd></div>}{quote?.couponDiscount > 0 && <div className="flex justify-between text-emerald-700"><dt>Coupon ({quote.coupon})</dt><dd>−{pkr(quote.couponDiscount)}</dd></div>}<div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold"><dt>Total</dt><dd>{pkr(quote?.total ?? total)}</dd></div></dl>
          <div className="rounded-lg bg-slate-50 p-3 text-sm"><div className="flex items-center gap-2 font-semibold"><Icon name="wallet" className="h-4 w-4 text-brand" />Pay with Wallet</div>{me.user ? <div className="mt-1 text-slate-600">Balance: <b>{pkr(me.balance)}</b></div> : <div className="mt-1 text-slate-600">Log in to pay from your wallet.</div>}</div>
          {me.user && quote && short == null && me.balance < quote.total && <Link to={addFundsLink(quote.total - me.balance)} className="btn-dark w-full">Add {pkr(quote.total - me.balance)} to wallet</Link>}
          {err && <div role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</div>}
          {short != null && <Link to={addFundsLink(short)} className="btn-dark w-full">Add {pkr(short)} to wallet</Link>}
          <Button className="btn-primary w-full py-3" loading={busy} onClick={place}>{me.user ? 'Place Order' : 'Log in to continue'}</Button>
        </div></aside>
      </div></div>
  );
}
