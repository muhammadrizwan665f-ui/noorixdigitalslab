import { useState } from 'react';
import { useApp } from '../lib/store';
import { sendAmount } from '../lib/format';

/** Logo uploaded by the admin, otherwise a neutral coloured badge with the method's initials (no third-party trademarks are bundled). */
export function MethodLogo({ m, size = 40 }: { m: { name: string; logoUrl?: string | null; color?: string }; size?: number }) {
  const [bad, setBad] = useState(false);
  const initials = m.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  if (m.logoUrl && !bad) return <img src={m.logoUrl} alt="" width={size} height={size} loading="lazy" onError={() => setBad(true)} className="shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1" style={{ width: size, height: size }} />;
  return <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-xl font-bold text-white" style={{ width: size, height: size, background: m.color || '#087BFF', fontSize: size * 0.38 }}>{initials}</span>;
}

/** Radio-style tiles so customers can see every method (with its logo) at a glance. */
export function MethodPicker({ methods, value, onChange }: { methods: any[]; value?: string; onChange: (code: string) => void }) {
  return <div role="radiogroup" aria-label="Payment method" className="grid grid-cols-2 gap-2">{methods.map((x) => {
    const on = x.code === value;
    return <button key={x.code} type="button" role="radio" aria-checked={on} onClick={() => onChange(x.code)}
      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${on ? 'border-brand bg-brand-50 ring-2 ring-brand/30' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
      <MethodLogo m={x} size={36} /><span className="min-w-0 text-sm font-semibold leading-tight text-navy-900">{x.name}{x.online && <span className="mt-0.5 block whitespace-nowrap text-[11px] font-semibold text-emerald-700">Auto Payment</span>}</span>
      {on && <svg viewBox="0 0 20 20" className="ml-auto h-4 w-4 shrink-0 text-brand" fill="currentColor" aria-hidden="true"><path d="M8 13.4 4.6 10l-1.2 1.2L8 15.8l9-9-1.2-1.2z" /></svg>}
    </button>; })}</div>;
}

function CopyRow({ label, value, mono = true }: { label: string; value: string; mono?: boolean }) {
  const { toast } = useApp();
  if (!value) return null;
  const copy = () => navigator.clipboard?.writeText(value).then(() => toast(`${label} copied`)).catch(() => toast('Copy failed — select and copy manually', 'err'));
  return <div className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200">
    <div className="min-w-0"><div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">{label}</div><div className={`break-all text-[15px] font-semibold text-navy-900 ${mono ? 'font-mono' : ''}`}>{value}</div></div>
    <button type="button" onClick={copy} className="btn-outline btn-sm shrink-0" aria-label={`Copy ${label}`}>Copy</button></div>;
}

/** The payment QR code with a button that saves it to the phone, for people who shop and pay on the same device. */
export function QrCode({ m }: { m: any }) {
  if (!m.qrUrl) return null;
  const qrName = `bmart-${String(m.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}-qr`;
  return <div className="mx-auto w-44 text-center sm:mx-0">
        <a href={m.qrUrl} target="_blank" rel="noopener noreferrer" className="block" aria-label="Open QR code in a new tab"><img src={m.qrUrl} alt={`${m.name} payment QR code`} className="aspect-square w-44 rounded-xl border border-slate-200 bg-white object-contain p-1.5" /></a>
        <a href={`${m.qrUrl}?download=${encodeURIComponent(qrName)}`} download={qrName} className="btn-primary btn-sm mt-2 w-full whitespace-nowrap"><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M4 16h12" /></svg>Download QR</a>
        <span className="mt-1.5 block text-xs leading-snug text-slate-600">Scan it, or save it and open it from your gallery in the {m.name} app.</span></div>;
}

/** Everything the customer needs to pay: logo, copyable account details, QR code and instructions. */
export function MethodDetails({ m, amount }: { m: any; amount?: number }) {
  const lines = String(m.instructions || '').split('\n').map((l) => l.trim()).filter(Boolean);
  return <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
    <div className="flex items-center gap-3 border-b border-slate-200 bg-white p-3.5" style={{ borderTop: `3px solid ${m.color || '#087BFF'}` }}>
      <MethodLogo m={m} size={44} /><div className="min-w-0"><div className="font-bold text-navy-900">{m.name}</div><div className="text-xs text-slate-500">Send payment, then enter the transaction ID</div></div></div>
    <div className="grid gap-3 p-3.5 sm:grid-cols-[1fr_auto]">
      <div className="space-y-2">
        {amount ? <div className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">Send exactly <b>{sendAmount(amount, m)}</b></div> : null}
        <CopyRow label="Account title" value={m.accountTitle} mono={false} />
        <CopyRow label={m.bankName ? 'Account number' : 'Account / mobile number'} value={m.accountNumber} />
        {m.bankName && <CopyRow label="Bank" value={m.bankName} mono={false} />}
        {m.iban && <CopyRow label="IBAN" value={m.iban} />}
      </div>
      <QrCode m={m} />
    </div>
    {lines.length > 0 && <ol className="space-y-1 border-t border-slate-200 p-3.5 pl-9 text-sm text-slate-600" style={{ listStyle: lines.length > 1 ? 'decimal' : 'none', paddingLeft: lines.length > 1 ? '2.25rem' : '0.875rem' }}>{lines.map((l, i) => <li key={i}>{l}</li>)}</ol>}
    <div className="border-t border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">Limit per deposit: {sendAmount(m.minAmount, m)} – {sendAmount(m.maxAmount, m)}</div>
  </div>;
}
