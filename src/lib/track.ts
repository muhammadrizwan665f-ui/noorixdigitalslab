/** Analytics events. Everything goes to the GTM dataLayer; Meta Pixel (if a pixel id is saved in admin settings) gets the matching standard event. Never throws. */
type W = { dataLayer?: unknown[]; fbq?: (...a: unknown[]) => void; _fbq?: unknown };
const META: Record<string, string> = { view_item: 'ViewContent', add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', purchase: 'Purchase' };

export function track(event: string, data: Record<string, unknown> = {}) {
  try {
    const w = window as unknown as W;
    (w.dataLayer = w.dataLayer || []).push({ event, currency: 'PKR', ...data });
    if (w.fbq) {
      const value = typeof data.value === 'number' ? data.value : undefined;
      const p = { currency: 'PKR', ...(value != null ? { value } : {}), ...(data.item_name ? { content_name: data.item_name } : {}) };
      if (META[event]) w.fbq('track', META[event], p); else w.fbq('trackCustom', event, p);
    }
  } catch { /* analytics must never break the shop */ }
}

/** Loads the Meta Pixel once. Only called with a numeric id (the server also validates it). */
export function loadPixel(id: string) {
  try {
    const w = window as unknown as W;
    if (!/^\d{5,20}$/.test(id) || w.fbq) return;
    const n: any = (w.fbq = function (...a: unknown[]) { n.callMethod ? n.callMethod(...a) : n.queue.push(a); });
    if (!w._fbq) w._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(s);
    w.fbq('init', id); w.fbq('track', 'PageView');
  } catch { /* ignore */ }
}
