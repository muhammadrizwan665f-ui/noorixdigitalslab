import { Icon } from './ui';
import { Link } from '../lib/router';
import { useApp } from '../lib/store';
import { fmtDate, pkr, waLink } from '../lib/format';

/** Amount (whole PKR) to prefill on the add-funds form so the customer tops up exactly what is missing. */
export const addFundsLink = (shortPaisa: number) => `/dashboard/wallet?add=1&amount=${Math.ceil(shortPaisa / 100)}`;

export const Stars = ({ avg, size = 'h-3.5 w-3.5' }: { avg: number; size?: string }) => (
  <span className="inline-flex" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <svg key={n} viewBox="0 0 20 20" className={`${size} ${n <= Math.round(avg) ? 'text-amber-400' : 'text-slate-300'}`} fill="currentColor"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" /></svg>)}</span>
);

/** "4.8 ★★★★★ (12) · 40 sold". Only real numbers are shown; nothing is rendered when there are no reviews and no sales. */
export function RatingLine({ p, className = '' }: { p: any; className?: string }) {
  if (!p.rating && !(p.sold > 0)) return null;
  return <div className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 ${className}`}>
    {p.rating && <span className="inline-flex items-center gap-1" aria-label={`Rated ${p.rating.avg} out of 5 from ${p.rating.count} reviews`}><Stars avg={p.rating.avg} /><b className="text-slate-700">{p.rating.avg}</b>({p.rating.count})</span>}
    {p.sold > 0 && <span>{p.sold.toLocaleString()} sold</span>}
  </div>;
}

const BADGES: [string, string][] = [['shield', 'Secure wallet payments'], ['bolt', 'Fast delivery'], ['refresh', 'Refund policy'], ['headset', 'WhatsApp support']];
export const TrustBadges = ({ refund }: { refund?: boolean }) => (
  <ul className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-600">{BADGES.filter(([i]) => refund !== false || i !== 'refresh').map(([i, t]) => <li key={t} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2"><Icon name={i} className="h-4 w-4 shrink-0 text-brand" />{t}</li>)}</ul>
);

export function Reviews({ p }: { p: any }) {
  if (!p.reviews?.length) return null;
  return <section className="card p-5"><h2 className="text-lg font-bold">Customer reviews</h2><p className="text-xs text-slate-500">From verified buyers who received this product.</p>
    <ul className="mt-3 divide-y divide-slate-100">{p.reviews.map((r: any) => <li key={r.id} className="py-3"><div className="flex items-center gap-2"><Stars avg={r.rating} /><span className="text-sm font-semibold">{r.author}</span><span className="text-xs text-slate-400">{fmtDate(r.createdAt)}</span></div>{r.body && <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{r.body}</p>}</li>)}</ul></section>;
}

/** Under the Buy button: top up exactly what is missing, or order through WhatsApp with the details already typed. */
export function BuyHelpers({ p, plan }: { p: any; plan: any }) {
  const { me, settings, brand } = useApp(); const wa = settings.whatsapp || '923154429417';
  const short = me.user && plan && me.balance < plan.price ? plan.price - me.balance : 0;
  const msg = `Hi ${brand.name}, I want to order ${p.name}${plan ? ` — ${plan.name} (${pkr(plan.price)})` : ''}.${me.user ? ` My account: ${me.user.email}` : ''}`;
  return <div className="space-y-2">
    {short > 0 && <Link to={addFundsLink(short)} className="btn-dark w-full">Add {pkr(short)} to wallet</Link>}
    <a className="btn-ghost w-full text-emerald-700" target="_blank" rel="noopener noreferrer" href={waLink(wa, msg)}><Icon name="whatsapp" className="h-4 w-4" />Order on WhatsApp</a>
  </div>;
}
