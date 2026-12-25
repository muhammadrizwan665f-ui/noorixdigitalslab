/** Display currency for the storefront. Money is always stored/charged in PKR paisa; USDT is a display conversion at the admin-set rate. The admin panel always shows PKR. */
let cur: 'PKR' | 'USDT' = 'PKR'; let rate = 290;
export const setDisplayCurrency = (c: 'PKR' | 'USDT', r: number) => { cur = c; rate = r > 0 ? r : 290; };
export const displayCurrency = () => cur;
export const usdtRate = () => rate;
export const usdtToPaisa = (usdt: number) => Math.round(usdt * rate * 100);
/** US dollar text for page descriptions (always USD, regardless of the visitor's display currency). */
export const usd = (paisa: number) => `US$${(paisa / 100 / rate).toFixed(2)}`;
export const fmtUsdt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' USDT';
export const pkr = (paisa: number | null | undefined) => {
  const v = (paisa ?? 0) / 100;
  if (cur === 'USDT' && !(typeof location !== 'undefined' && location.pathname.startsWith('/admin'))) return fmtUsdt(v / rate);
  return 'PKR ' + v.toLocaleString('en-PK', { maximumFractionDigits: 2 });
};
/** Wallets and banks in Pakistan take whole rupees; crypto takes USDT cents. What the customer must send is therefore always in the method's own currency, whatever prices are displayed in. */
export const isCrypto = (m: { code?: string; name?: string }) => /usdt|tether|trc20|bep20|erc20|binance|bybit|crypto/i.test(`${m.code ?? ''} ${m.name ?? ''}`);
export const sendAmount = (paisa: number, m: { code?: string; name?: string }) => (isCrypto(m) ? fmtUsdt(Math.ceil(paisa / rate - 1e-6) / 100) : 'PKR ' + Math.ceil(paisa / 100).toLocaleString('en-PK'));
const pk = { timeZone: 'Asia/Karachi' } as const;
const d = (s: string) => new Date(s.endsWith('Z') ? s : s + 'Z');
export const fmtDate = (s?: string | null) => (s ? d(s).toLocaleDateString('en-GB', { ...pk, day: '2-digit', month: 'short', year: 'numeric' }) : '—');
export const fmtDateTime = (s?: string | null) => (s ? d(s).toLocaleString('en-GB', { ...pk, day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');
export const toPaisa = (v: string | number) => Math.round(Number(v) * 100);
export const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
export const waLink = (num: string, text = '') => `https://wa.me/${num.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
