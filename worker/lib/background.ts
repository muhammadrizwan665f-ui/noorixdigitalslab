import type { Context } from 'hono';

/** Run work after the response is sent (waitUntil). Without an ExecutionContext (tests) it is simply awaited. Errors are logged, never thrown. */
export async function background(c: Context<any>, job: Promise<unknown>): Promise<void> {
  const safe = job.catch((e) => console.error('background job failed', e));
  let ctx: { waitUntil(p: Promise<unknown>): void } | null = null;
  try { ctx = c.executionCtx; } catch { /* no ExecutionContext in tests */ }
  if (ctx) ctx.waitUntil(safe); else await safe;
}
