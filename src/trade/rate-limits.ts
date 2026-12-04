// Adapted from Exiled Exchange 2 (renderer/src/web/price-check/trade/common.ts).
// MIT License, Copyright (c) 2020 Alexander Drozdov. See THIRD_PARTY_NOTICES.md.
// Changes: config lookup replaced by a constant, headers come from our Rust proxy as a plain object.

import { shallowReactive } from "vue";
import { RateLimiter } from "./RateLimiter";

/** Extra seconds added to every server window, to absorb network latency. */
const DESYNC_FIX = 0.5;

// Start conservative; the real limits are learned from the first response headers.
export const RATE_LIMIT_RULES = {
  SEARCH: shallowReactive(new Set([new RateLimiter(1, 5)])),
  FETCH: shallowReactive(new Set([new RateLimiter(1, 5)])),
  LEAGUES: shallowReactive(new Set([new RateLimiter(1, 5)])),
};

export function adjustRateLimits(
  clientLimits: Set<RateLimiter>,
  headers: Record<string, string>,
): void {
  const rulesHeader = headers["x-rate-limit-rules"];
  if (!rulesHeader) return;

  const rules = rulesHeader.split(",").map((r) => r.trim().toLowerCase());
  const limitStr = rules.map((r) => headers[`x-rate-limit-${r}`]).join(",");
  const stateStr = rules.map((r) => headers[`x-rate-limit-${r}-state`]).join(",");

  const limitRuleState = stateStr
    .split(",")
    .map((rule) => Number(rule.split(":")[0]));
  const limitRule = limitStr
    .split(",")
    .map((rule) => rule.split(":"))
    .map((rule, idx) => ({
      max: Number(rule[0]),
      window: Number(rule[1]) + DESYNC_FIX,
      state: limitRuleState[idx],
    }));

  // drop limits the server no longer reports
  for (const limit of clientLimits) {
    if (!limitRule.some((s) => limit.isEqualLimit(s))) {
      clientLimits.delete(limit);
      limit.destroy();
    }
  }

  // server has seen more requests than we think: burn the difference
  for (const limit of clientLimits) {
    const server = limitRule.find((s) => limit.isEqualLimit(s))!;
    const delta = server.state - limit.stack.length;
    for (let i = 0; i < Math.min(delta, limit.available); ++i) {
      limit.wait();
    }
  }

  // add limits we did not know about yet
  serverLimits: for (const server of limitRule) {
    for (const limit of clientLimits) {
      if (limit.isEqualLimit(server)) continue serverLimits;
    }
    const rl = new RateLimiter(server.max, server.window);
    clientLimits.add(rl);
    for (let i = 0; i < server.state; ++i) rl.wait();
  }
}

/** Refuse to start a request that would sit in the queue for a long time. */
export function preventQueueCreation(
  targets: Array<{ count: number; limiters: Iterable<RateLimiter> }>,
) {
  const estimatedMillis = Math.max(
    ...targets.map((t) => {
      const estimated = RateLimiter.estimateTime(t.count, t.limiters);
      const clean = RateLimiter.estimateTime(t.count, t.limiters, true);
      return estimated === clean ? 0 : estimated;
    }),
  );
  if (estimatedMillis >= 1500) {
    throw new Error(`Rate limited — retry in ${Math.round(estimatedMillis / 1000)}s`);
  }
}
