import { useEffect, useState } from 'react';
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

/** One switch: this browser shows a desktop notification for every payment request and order. */
export function DesktopAlerts() {
  const { toast } = useApp(); const [on, setOn] = useState<boolean | null>(null); const [busy, setBusy] = useState(false);
  useEffect(() => { void (async () => {
    if (!supported()) return setOn(false);
    const reg = await navigator.serviceWorker.getRegistration('/sw.js'); const sub = await reg?.pushManager.getSubscription();
    if (!sub || Notification.permission !== 'granted') return setOn(false);
    setOn(true);
    // Keeps the saved address current, in case the browser changed it.
    try { await connect((await get('/admin/desktop')).publicKey); } catch { /* tried again on the next visit */ }
  })().catch(() => setOn(false)); }, []);
  const run = async (job: () => Promise<void>) => { setBusy(true); try { await job(); } catch (e) { toast((e as ApiError).message || 'Desktop alerts could not be changed', 'err'); } setBusy(false); };
  const turnOn = () => run(async () => {
    if (!supported()) return toast('This browser can’t show desktop alerts. Use Chrome, Edge or Firefox on your computer.', 'err');
    if ((await Notification.requestPermission()) !== 'granted') return toast('Notifications are blocked. Click the icon left of the address bar, allow Notifications, then try again.', 'err');
    const endpoint = await connect((await get('/admin/desktop')).publicKey);
    setOn(true); await post('/admin/desktop/test', { endpoint }); toast('Desktop alerts are on. A test alert is on its way.');
  });
  const turnOff = () => run(async () => {
    const sub = await (await navigator.serviceWorker.getRegistration('/sw.js'))?.pushManager.getSubscription();
    if (sub) { await post('/admin/desktop/unsubscribe', { endpoint: sub.endpoint }); await sub.unsubscribe(); }
    setOn(false); toast('Desktop alerts are off on this computer');
  });
  const test = () => run(async () => {
    const sub = await (await navigator.serviceWorker.getRegistration('/sw.js'))?.pushManager.getSubscription();
    await post('/admin/desktop/test', { endpoint: sub!.endpoint }); toast('Test alert sent');
  });
  if (on === null) return null;
  if (!on) return <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4">
    <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand"><Icon name="bell" className="h-5 w-5" /></span><div><div className="font-semibold text-navy-900">Get desktop alerts</div><p className="text-sm text-slate-500">See new payments and orders on this computer, even when this tab is closed.</p></div></div>
    <button className="btn-primary btn-sm" disabled={busy} onClick={turnOn}>{busy ? 'Turning on…' : 'Turn on alerts'}</button></div>;
  return <div className="mb-4 flex items-center justify-end gap-3 text-xs text-slate-500"><span className="flex items-center gap-1.5"><Icon name="bell" className="h-3.5 w-3.5 text-emerald-600" />Desktop alerts on</span><button className="font-medium underline" disabled={busy} onClick={test}>Send test</button><button className="font-medium underline" disabled={busy} onClick={turnOff}>Turn off</button></div>;
}
