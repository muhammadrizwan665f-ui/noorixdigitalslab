import { Fragment, createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { get, post, setCsrf, ApiError } from './api';
import { brandFrom, type Brand } from './brand';
import { loadPixel } from './track';
import { setDisplayCurrency } from './format';

/**
 * Data the Worker already put in the page (see worker/seo/index.ts), so the first screen shows content instead of a spinner.
 * Only used right after the page loads; later visits to the same screen fetch fresh data.
 */
const PRE = (typeof window === 'undefined' ? {} : (window as unknown as { __PRE?: Record<string, unknown> }).__PRE) ?? {};
const preloaded = <T,>(path: string | null): T | null => (path && performance.now() < 15_000 && path in PRE ? (PRE[path] as T) : null);

export interface Me { user: { id: string; email: string; name: string; phone: string | null; isStaff: boolean; emailVerified: boolean } | null; balance: number; unread: number; perms: string[]; isSuper: boolean }
export interface CartLine { planId: string; productId: string; productName: string; planName: string; price: number; brandColor: string; inputFields: any[]; input: Record<string, string> }
type Settings = Record<string, string>;

interface Ctx {
  me: Me; ready: boolean; settings: Settings; brand: Brand;
  currency: 'PKR' | 'USDT'; setCurrency: (c: 'PKR' | 'USDT') => void;
  refresh: () => Promise<void>; login: (e: string, p: string) => Promise<Me>; register: (d: any) => Promise<Me>; logout: () => Promise<void>;
  can: (perm: string) => boolean;
  cart: CartLine[]; addToCart: (l: CartLine) => void; removeFromCart: (planId: string) => void; setInput: (planId: string, k: string, v: string) => void; clearCart: () => void;
  toast: (msg: string, kind?: 'ok' | 'err') => void; toasts: { id: number; msg: string; kind: string }[];
}
const empty: Me = { user: null, balance: 0, unread: 0, perms: [], isSuper: false };
const C = createContext<Ctx>(null as any);
export const useApp = () => useContext(C);

const readCart = (): CartLine[] => { try { return JSON.parse(localStorage.getItem('nx_cart') || '[]'); } catch { return []; } };

export function AppProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me>(empty); const [ready, setReady] = useState(false); const [settings, setSettings] = useState<Settings>(() => preloaded<Settings>('/public/settings') ?? {});
  const [cart, setCart] = useState<CartLine[]>(readCart); const [toasts, setToasts] = useState<{ id: number; msg: string; kind: string }[]>([]);
  const [pref, setPref] = useState<'PKR' | 'USDT'>(() => { try { const saved = localStorage.getItem('nx_currency'); if (saved === 'USDT' || saved === 'PKR') return saved; } catch { /* private mode */ }
    const geo = (window as unknown as { __GEO?: string }).__GEO; return geo && geo !== 'PK' ? 'USDT' : 'PKR'; });   // first visit: dollars for visitors outside Pakistan
  const usdtOn = settings.usdt_enabled !== '0'; const currency: 'PKR' | 'USDT' = usdtOn ? pref : 'PKR';
  setDisplayCurrency(currency, Number(settings.usdt_rate) || 290);   // set during render so every child formats with the right currency
  const setCurrency = useCallback((c: 'PKR' | 'USDT') => { setPref(c); try { localStorage.setItem('nx_currency', c); } catch { /* private mode */ } }, []);
  const apply = (m: any): Me => { setCsrf(m.csrf ?? ''); const v: Me = { user: m.user, balance: m.balance ?? 0, unread: m.unread ?? 0, perms: m.perms ?? [], isSuper: !!m.isSuper }; setMe(v); return v; };
  const refresh = useCallback(async () => { try { apply(await get('/auth/me')); } catch { /* offline */ } }, []);
  useEffect(() => { (async () => { await Promise.all([refresh(), get('/public/settings').then(setSettings).catch(() => {})]); setReady(true); })(); }, [refresh]);
  useEffect(() => { if (settings.meta_pixel_id) loadPixel(settings.meta_pixel_id); }, [settings.meta_pixel_id]);
  useEffect(() => { try { localStorage.setItem('nx_cart', JSON.stringify(cart)); } catch { /* private mode */ } }, [cart]);
  const toast = useCallback((msg: string, kind: 'ok' | 'err' = 'ok') => { const id = Date.now() + Math.random(); setToasts((t) => [...t, { id, msg, kind }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500); }, []);
  const value = useMemo<Ctx>(() => ({
    me, ready, settings, brand: brandFrom(settings), refresh, toast, toasts, currency, setCurrency,
    login: async (email, password) => apply(await post('/auth/login', { email, password })),
    register: async (d) => apply(await post('/auth/register', d)),
    logout: async () => { await post('/auth/logout').catch(() => {}); setCsrf(''); setMe(empty); },
    can: (p) => me.isSuper || me.perms.includes(p),
    cart,
    addToCart: (l) => setCart((c) => (c.some((x) => x.planId === l.planId) ? c.map((x) => (x.planId === l.planId ? l : x)) : [...c, l])),
    removeFromCart: (id) => setCart((c) => c.filter((x) => x.planId !== id)),
    setInput: (id, k, v) => setCart((c) => c.map((x) => (x.planId === id ? { ...x, input: { ...x.input, [k]: v } } : x))),
    clearCart: () => setCart([]),
  }), [me, ready, settings, cart, toasts, refresh, toast, currency, setCurrency]);
  return <C.Provider value={value}><Fragment key={currency}>{children}</Fragment></C.Provider>;
}

/** Fetch hook with loading/error + reload. */
export function useApi<T = any>(path: string | null, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(() => preloaded<T>(path)); const [error, setError] = useState<string>(''); const [loading, setLoading] = useState(!!path && !data); const [n, setN] = useState(0);
  useEffect(() => {
    if (!path) return; const pre = n === 0 ? preloaded<T>(path) : null;
    if (pre) { setData(pre); setError(''); setLoading(false); return; }
    let live = true; setLoading(true);
    get<T>(path).then((d) => { if (live) { setData(d); setError(''); } }).catch((e: ApiError) => { if (live) setError(e.message); }).finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [path, n, ...deps]);
  return { data, error, loading, reload: () => setN((x) => x + 1), setData };
}
