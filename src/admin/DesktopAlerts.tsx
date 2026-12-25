import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from '../lib/router';
import { get, post, type ApiError } from '../lib/api';
import { useApp } from '../lib/store';
import { Icon } from '../components/ui';

const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const same = (a: ArrayBuffer | null | undefined, b: Uint8Array) => !!a && a.byteLength === b.length && new Uint8Array(a).every((x, i) => x === b[i]);

async function connect(key: string) {
  const reg = await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (sub && !same(sub.options.applicationServerKey, bytes(key))) { await sub.unsubscribe(); sub = null; }
  sub ??= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) });
  const j = sub.toJSON();
  await post('/admin/desktop/subscribe', { endpoint: sub.endpoint, p256dh: j.keys!.p256dh, auth: j.keys!.auth });
  return sub.endpoint;
}

/** Two short tones. Browsers allow sound only after a click somewhere on the page. */
let audio: AudioContext | null = null;
function chime() {
  try {
    audio ??= new AudioContext(); void audio.resume();
    [880, 1320].forEach((hz, i) => { const o = audio!.createOscillator(), g = audio!.createGain(), t = audio!.currentTime + i * 0.18; o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g).connect(audio!.destination); o.start(t); o.stop(t + 0.4); });
  } catch { /* no sound available */ }
}

/** A small window that stays above every other program. Windows notification settings have no say in it. */
const canFloat = () => 'documentPictureInPicture' in window;
export const openAlertWindow = () => window.dispatchEvent(new Event('bmart:alert-window'));
async function floatWindow(): Promise<Window> {
  const w: Window = await (window as any).documentPictureInPicture.requestWindow({ width: 360, height: 300 });
  for (const node of document.querySelectorAll('style,link[rel=stylesheet]')) w.document.head.appendChild(node.cloneNode(true));
  for (const { name, value } of document.documentElement.attributes) w.document.documentElement.setAttribute(name, value);
  w.document.title = 'B-MART alerts'; w.document.body.className = document.body.className; w.document.body.style.margin = '0';
  return w;
}

/** Alerts inside the admin panel, with a sound. They don't depend on Windows, Chrome settings or a permission. */
export function AlertPopups() {
  const [items, setItems] = useState<{ id: string; title: string; body: string; link: string }[]>([]); const after = useRef('');
  const [win, setWin] = useState<Window | null>(null); const { toast } = useApp(); const nav = useNavigate();
  useEffect(() => {
    const open = async () => {
      if (!canFloat()) return toast('This browser can’t open an alert window. Use the latest Chrome or Edge.', 'err');
      try { const w = await floatWindow(); w.addEventListener('pagehide', () => setWin(null)); setWin(w); } catch (e) { toast((e as Error).message || 'The alert window could not be opened', 'err'); }
    };
    window.addEventListener('bmart:alert-window', open); return () => window.removeEventListener('bmart:alert-window', open);
  }, []);
  useEffect(() => {
    let busy = false;
    const check = async () => {
      if (busy) return; busy = true;
      try { const r = await get(`/admin/desktop/new?after=${encodeURIComponent(after.current)}`); after.current = r.after; if (r.items.length) { setItems((x) => [...r.items.reverse(), ...x].slice(0, 5)); chime(); } } catch { /* tried again shortly */ }
      busy = false;
    };
    void check(); const t = setInterval(check, 15_000);
    // A push arrives sooner than the next check.
    const onPush = (e: MessageEvent) => { 
      const a = e.data?.alert; if (!a) return;
      if (a.tag !== 'test') return void check();
      setItems((x) => [{ id: 'test', title: a.title, body: a.body, link: a.link }, ...x.filter((i) => i.id !== 'test')].slice(0, 5)); chime();
    };
    const wake = () => { audio ??= typeof AudioContext === 'undefined' ? null : new AudioContext(); void audio?.resume(); };
    navigator.serviceWorker?.addEventListener('message', onPush); window.addEventListener('pointerdown', wake, { once: true });
    return () => { clearInterval(t); navigator.serviceWorker?.removeEventListener('message', onPush); window.removeEventListener('pointerdown', wake); };
  }, []);
  useEffect(() => { const plain = document.title.replace(/^\(\d+\) /, ''); document.title = items.length ? `(${items.length}) ${plain}` : plain; }, [items]);
  const close = (id: string) => setItems((x) => x.filter((i) => i.id !== id));
  const go = (i: { id: string; link: string }) => { close(i.id); nav(i.link || '/admin'); window.focus(); };
  const floating = win && createPortal(<div className={`min-h-screen p-4 ${items.length ? 'bg-brand' : 'bg-surface'}`} role="status">
    {!items.length ? <div className="grid min-h-[80vh] place-items-center text-center"><div><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand"><Icon name="bell" className="h-6 w-6" /></span><p className="mt-3 font-bold text-navy-900">Watching for payments and orders</p><p className="mt-1 text-sm text-slate-500">Keep this window in a corner of your screen, and the admin tab open.</p></div></div>
      : <div className="space-y-3">{items.map((i) => <div key={i.id} className="rounded-2xl bg-surface p-4"><div className="font-bold text-navy-900">{i.title}</div><p className="mt-0.5 text-sm text-slate-600">{i.body}</p><div className="mt-3 flex justify-end gap-2"><button className="btn-ghost btn-sm" onClick={() => close(i.id)}>Dismiss</button><button className="btn-primary btn-sm" onClick={() => go(i)}>Open</button></div></div>)}</div>}
  </div>, win.document.body);
  return <>{floating}<div aria-live="assertive" className="fixed right-4 top-4 z-[60] w-[min(22rem,calc(100vw-2rem))] space-y-3">{items.map((i) => <div key={i.id} className="rounded-2xl border border-brand/50 bg-surface p-4 shadow-lift">
    <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon name="bell" className="h-4 w-4" /></span><div className="min-w-0"><div className="font-bold text-navy-900">{i.title}</div><p className="text-sm text-slate-600">{i.body}</p></div></div>
    <div className="mt-3 flex justify-end gap-2"><button className="btn-ghost btn-sm" onClick={() => close(i.id)}>Dismiss</button><Link to={i.link || '/admin'} onClick={() => close(i.id)} className="btn-primary btn-sm">Open</Link></div></div>)}</div></>;
}

/** Resolves true when this browser really receives the test alert. */
const received = () => new Promise<boolean>((ok) => {
  const done = (v: boolean) => { clearTimeout(t); navigator.serviceWorker.removeEventListener('message', on); ok(v); };
  const on = (e: MessageEvent) => { if (e.data?.alert?.tag === 'test') done(true); };
  const t = setTimeout(() => done(false), 12_000); navigator.serviceWorker.addEventListener('message', on);
});

/** One switch: this browser shows a desktop notification for every payment request and order. */
export function DesktopAlerts() {
  const { toast } = useApp(); const [on, setOn] = useState<boolean | null>(null); const [busy, setBusy] = useState(false); const [result, setResult] = useState<'' | 'hidden' | 'lost'>('');
  useEffect(() => { void (async () => {
    if (!supported()) return setOn(false);
    const reg = await navigator.serviceWorker.getRegistration('/sw.js'); const sub = await reg?.pushManager.getSubscription();
    if (!sub || Notification.permission !== 'granted') return setOn(false);
    setOn(true);
    // Keeps the saved address current, in case the browser changed it.
    try { await connect((await get('/admin/desktop')).publicKey); } catch { /* tried again on the next visit */ }
  })().catch(() => setOn(false)); }, []);
  const run = async (job: () => Promise<void>) => { setBusy(true); try { await job(); } catch (e) { toast((e as ApiError).message || 'Desktop alerts could not be changed', 'err'); } setBusy(false); };
  const tryIt = async (endpoint: string) => { setResult(''); const arrives = received(); await post('/admin/desktop/test', { endpoint }); setResult((await arrives) ? 'hidden' : 'lost'); };
  const turnOn = () => run(async () => {
    if (!supported()) return toast('This browser can’t show desktop alerts. Use Chrome, Edge or Firefox on your computer.', 'err');
    if ((await Notification.requestPermission()) !== 'granted') return toast('Notifications are blocked. Click the icon left of the address bar, allow Notifications, then try again.', 'err');
    const endpoint = await connect((await get('/admin/desktop')).publicKey);
    setOn(true); await tryIt(endpoint);
  });
  const turnOff = () => run(async () => {
    const sub = await (await navigator.serviceWorker.getRegistration('/sw.js'))?.pushManager.getSubscription();
    if (sub) { await post('/admin/desktop/unsubscribe', { endpoint: sub.endpoint }); await sub.unsubscribe(); }
    setOn(false); toast('Desktop alerts are off on this computer');
  });
  const test = () => run(async () => {
    const sub = await (await navigator.serviceWorker.getRegistration('/sw.js'))?.pushManager.getSubscription();
    await tryIt(sub!.endpoint);
  });
  if (on === null) return null;
  if (!on) return <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4">
    <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand"><Icon name="bell" className="h-5 w-5" /></span><div><div className="font-semibold text-navy-900">Get desktop alerts</div><p className="text-sm text-slate-500">See new payments and orders on this computer, even when this tab is closed.</p></div></div>
    <div className="flex gap-2">{canFloat() && <button className="btn-outline btn-sm" onClick={openAlertWindow}>Open alert window</button>}<button className="btn-primary btn-sm" disabled={busy} onClick={turnOn}>{busy ? 'Turning on…' : 'Turn on alerts'}</button></div></div>;
  return <><div className="mb-4 flex items-center justify-end gap-3 text-xs text-slate-500"><span className="flex items-center gap-1.5"><Icon name="bell" className="h-3.5 w-3.5 text-emerald-600" />Desktop alerts on</span>{canFloat() && <button className="font-medium underline" onClick={openAlertWindow}>Alert window</button>}<button className="font-medium underline" disabled={busy} onClick={test}>{busy ? 'Testing…' : 'Send test'}</button><button className="font-medium underline" disabled={busy} onClick={turnOff}>Turn off</button></div>
    {result && <div role="status" className="mb-5 rounded-2xl border border-line bg-surface p-4 text-sm text-slate-600"><div className="flex items-start justify-between gap-3"><div>{result === 'hidden' ? <><p className="font-semibold text-navy-900">Chrome received the test alert.</p><p className="mt-1">Did it also appear in the bottom right corner of your screen? If not, Windows is hiding it:</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5"><li>Open Windows Settings, System, Notifications.</li><li>Turn on Notifications, and turn off Do not disturb.</li><li>In the list below, turn on Google Chrome and its notification banners.</li><li>Press Send test again.</li></ol><p className="mt-3">Still nothing? Use the alert window instead. It stays above your other programs and doesn’t need Windows notifications.</p><button className="btn-primary btn-sm mt-2" onClick={openAlertWindow}>Open alert window</button></>
      : <><p className="font-semibold text-navy-900">The test alert didn’t reach this browser.</p><p className="mt-1">A VPN, firewall or antivirus may be blocking Google’s notification service. Alerts still appear here while an admin tab is open.</p></>}</div><button className="btn-ghost btn-sm shrink-0" onClick={() => setResult('')}>Close</button></div></div>}</>;
}
