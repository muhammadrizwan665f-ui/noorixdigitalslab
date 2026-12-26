import type { Post } from './blog_types';
import { POST_META } from './blog_meta';

/** Loads one article's text on demand, so nobody downloads all articles to read one. */
const LOAD: Record<string, () => Promise<Record<string, unknown>>> = {
  payments: () => import('./posts/payments'), streaming: () => import('./posts/streaming'), ai: () => import('./posts/ai'), creative: () => import('./posts/creative'),
  security: () => import('./posts/security'), business: () => import('./posts/business'), guides: () => import('./posts/guides'), safety2: () => import('./posts/safety2'), creative2: () => import('./posts/creative2'), business2: () => import('./posts/business2'), streaming2: () => import('./posts/streaming2'), payments2: () => import('./posts/payments2'), ai2: () => import('./posts/ai2'),
};
export async function loadPost(slug: string): Promise<Post | null> {
  const m = POST_META.find((p) => p.slug === slug); if (!m) return null;
  const mod = await LOAD[m.file]();
  return (Object.values(mod).filter(Array.isArray).flat() as Post[]).find((p) => p.slug === slug) ?? null;
}
