import { invoke } from "@tauri-apps/api/core";
import type { ParsedItem } from "../parser/item";
import { RateLimiter } from "./RateLimiter";
import { RATE_LIMIT_RULES, adjustRateLimits, preventQueueCreation } from "./rate-limits";

const TRADE = "https://www.pathofexile.com/api/trade2";

interface ApiResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

async function request<T>(
  limiters: Set<RateLimiter>,
  method: "GET" | "POST",
  url: string,
  body?: unknown,
): Promise<T> {
  await RateLimiter.waitMulti(limiters);
  const res = await invoke<ApiResponse>("api_request", {
    method,
    url,
    body: body === undefined ? null : JSON.stringify(body),
  });
  adjustRateLimits(limiters, res.headers);

  if (res.status === 429) {
    throw new Error(`Rate limited by GGG — retry in ${res.headers["retry-after"] ?? "?"}s`);
  }
  const json = JSON.parse(res.body);
  if (res.status >= 400 || json.error) {
    throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  }
  return json as T;
}

export interface League {
  id: string;
  text: string;
}

export async function getLeagues(): Promise<League[]> {
  const data = await request<{ result: League[] }>(
    RATE_LIMIT_RULES.LEAGUES,
    "GET",
    `${TRADE}/data/leagues`,
  );
  return data.result;
}

export interface Listing {
  id: string;
  amount: number;
  currency: string;
  account: string;
  online: boolean;
  indexed: string;
}

export interface SearchResult {
  total: number;
  queryId: string;
  listings: Listing[];
  /** Link to the same search on the trade website. */
  url: string;
}

function buildQuery(item: ParsedItem) {
  const query: Record<string, unknown> = {
    status: { option: "online" },
  };

  if (item.rarity === "Unique") {
    query.name = item.name;
    if (item.baseType) query.type = item.baseType;
  } else if (item.baseType) {
    // Rares/magic: price the base only for now. Mod filters come with the EE2 parser port.
    query.type = item.baseType;
  } else {
    query.type = item.name;
  }

  return { query, sort: { price: "asc" } };
}

export async function priceCheck(item: ParsedItem, league: string): Promise<SearchResult> {
  preventQueueCreation([
    { count: 1, limiters: RATE_LIMIT_RULES.SEARCH },
    { count: 1, limiters: RATE_LIMIT_RULES.FETCH },
  ]);

  const leaguePath = `poe2/${encodeURIComponent(league)}`;
  const search = await request<{ id: string; total: number; result: string[] }>(
    RATE_LIMIT_RULES.SEARCH,
    "POST",
    `${TRADE}/search/${leaguePath}`,
    buildQuery(item),
  );

  const url = `https://www.pathofexile.com/trade2/search/${leaguePath}/${search.id}`;
  const ids = search.result.slice(0, 10); // fetch endpoint takes max 10 ids
  if (ids.length === 0) return { total: 0, queryId: search.id, listings: [], url };

  const fetched = await request<{ result: any[] }>(
    RATE_LIMIT_RULES.FETCH,
    "GET",
    `${TRADE}/fetch/${ids.join(",")}?query=${search.id}`,
  );

  const listings: Listing[] = fetched.result
    .filter((r) => r?.listing?.price)
    .map((r) => ({
      id: r.id,
      amount: r.listing.price.amount,
      currency: r.listing.price.currency,
      account: r.listing.account?.name ?? "?",
      online: Boolean(r.listing.account?.online),
      indexed: r.listing.indexed,
    }));

  return { total: search.total, queryId: search.id, listings, url };
}
