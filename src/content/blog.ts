/**
 * Blog articles. They live in code (not the database) so the blog needs no migration or admin changes and is rendered both by the
 * React app and by the Worker for crawlers. Every article must be original, evergreen, useful without buying anything and free of
 * claims that can go out of date (prices, plan features, brand policies).
 *
 * To add one: write it in the right file in ./posts, then run `npm run blog:meta` (a test fails if you forget).
 * This module contains the full text of everything, so the browser app must import blog_meta.ts and blog_load.ts instead.
 */
import { PAYMENTS } from './posts/payments';
import { STREAMING } from './posts/streaming';
import { AI } from './posts/ai';
import { CREATIVE } from './posts/creative';
import { SECURITY, MOBILE } from './posts/security';
import { BUSINESS } from './posts/business';
import { GUIDES } from './posts/guides';
import { SAFETY2 } from './posts/safety2';
import { AI2 } from './posts/ai2';
import { PAYMENTS2 } from './posts/payments2';
import { STREAMING2 } from './posts/streaming2';
import { BUSINESS2 } from './posts/business2';
import { CREATIVE2 } from './posts/creative2';
import type { Post } from './blog_types';
export * from './blog_types';

/** File name -> articles. The names are used by blog_load.ts to fetch only the file an article is in. */
export const FILES: Record<string, Post[]> = { payments: PAYMENTS, streaming: STREAMING, ai: AI, creative: CREATIVE, security: [...SECURITY, ...MOBILE], business: BUSINESS, guides: GUIDES, safety2: SAFETY2, ai2: AI2, payments2: PAYMENTS2, streaming2: STREAMING2, business2: BUSINESS2, creative2: CREATIVE2 };
/** Mixed by topic, so the list does not open with eleven articles about one subject. */
const lists = [PAYMENTS, AI, STREAMING, BUSINESS, CREATIVE, SECURITY, MOBILE];
const mixed: Post[] = [];
for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i]) mixed.push(l[i]);
export const POSTS: Post[] = [...mixed, ...GUIDES, ...SAFETY2, ...AI2, ...PAYMENTS2, ...STREAMING2, ...BUSINESS2, ...CREATIVE2];
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
