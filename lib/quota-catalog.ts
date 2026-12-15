import { createHash } from "node:crypto";

// Only publish standalone advertisements, never infer an owner or a completed sale.
const market = "Liquor License Marketplace";
const root = "https://liquorlicensemarketplace.com/florida/";
const mismatches = new Set(
  "Baker Bradford Calhoun Columbia DeSoto Dixie Franklin Gadsden Gilchrist Gulf Hamilton Hardee Hendry Holmes Jackson Jefferson Lafayette Levy Liberty Madison Monroe Okeechobee Putnam Suwannee Taylor Union Wakulla Walton Washington".split(
    " ",
  ),
);
const notice =
  "External advertisement. Asking price, license type, transferability and availability require confirmation. Fees may be additional.";
type Row = {
  county: string;
  price: number | null;
  source_url: string | null;
  source_ref: string | null;
  publication_hold: boolean;
  status: string;
  inventory_class: string;
  license_type: string;
  source_name: string;
};
type Review = {
  source_url: string;
  review_status: string;
  reviewer_notes: string | null;
  county: string | null;
  price: number | null;
};
type Ad = {
  county: string;
  url: string;
  title: string;
  price: number;
  type: string;
};
const canonical = (url: string | null) =>
  (url || "").split(/[?#]/)[0].replace(/\/+$/, "").toLowerCase();
const key = (county: string, price: number | null) =>
  county.toLowerCase() + "|" + price;
const titleText = (t: string) =>
  t
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/gi, "–")
    .replace(/\s+/g, " ")
    .trim();
const money = (s: string) => Number(s.replace(/[$,\s]/g, ""));
const label = (price: number) => "$" + price.toLocaleString("en-US");

async function pool<T>(
  input: T[],
  size: number,
  work: (item: T) => Promise<void>,
) {
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < input.length) await work(input[next++]);
    }),
  );
}

export function parseCounty(html: string, county: string) {
  const expected = html.match(
    /Current inventory<\/small>\s*<strong>(\d+) active listing/i,
  );
  if (!expected) throw Error("Missing inventory count");
  const ads: Ad[] = [];
  let count = 0,
    excluded = 0;
  const history: number[] = [];
  const seen = new Set<string>();
  for (const m of html.matchAll(
    /<h3>\s*<a href="(https:\/\/liquorlicensemarketplace\.com\/liquor-license\/[a-z0-9-]+\/)">([^<]+)<\/a><\/h3>\s*(?:<strong>([^<]+)<\/strong>)?/gi,
  )) {
    const [, url, title, amount = ""] = m;
    if (/^sold\b/i.test(title.trim())) {
      const original = title.match(/\$([0-9,]+)/)?.[1];
      if (original) history.push(money(original));
      continue;
    }
    if (seen.has(url)) continue;
    seen.add(url);
    count++;
    const price = money(amount);
    const type = /\b4COP\b/i.test(title)
      ? "4COP Quota"
      : "3PS Quota / Package Store";
    if (
      !title.startsWith(county + " FL ") ||
      !/\b(?:4COP|3PS)\b/i.test(title) ||
      /SRX|SFS|2COP|sold|pending|unverified|restaurant|business|auction/i.test(
        title + " " + amount + url,
      ) ||
      !Number.isSafeInteger(price) ||
      price < 10000 ||
      price > 10000000
    ) {
      excluded++;
      continue;
    }
    ads.push({ county, url, price, type, title: titleText(title) });
  }
  return { ads, history, excluded, count, expected: Number(expected[1]) };
}

export async function scanCatalog(
  get: (url: string) => Promise<string>,
  rows: Row[],
  reviews: Review[],
  paid: { county: string; approved_asking_price: number | null }[],
) {
  const index = await get(root);
  const counties = new Map<string, string>();
  for (const m of index.matchAll(
    /href="(https:\/\/liquorlicensemarketplace\.com\/florida\/counties\/[a-z-]+\/)">([A-Za-z. -]+ County) Liquor Licenses for Sale<\/a>/g,
  ))
    counties.set(m[2], m[1]);
  if (counties.size !== 67 || new Set(counties.values()).size !== 67)
    throw Error("Incomplete Florida county index: " + counties.size);
  const sold = new Set<string>();
  const ads: Ad[] = [],
    failures: string[] = [],
    checked: string[] = [];
  let excluded = 0;
  await pool([...counties], 5, async ([county, url]) => {
    try {
      let result = parseCounty(await get(url), county);
      if (result.count < result.expected)
        result = parseCounty(
          await get(url + "?view_all=1&license_type&sort_price=low"),
          county,
        );
      if (result.count !== result.expected) throw Error("Card count mismatch");
      for (const price of result.history) sold.add(key(county, price));
      checked.push(county);
      ads.push(...result.ads);
      excluded += result.excluded;
    } catch {
      failures.push(county);
    }
  });
  const byUrl = new Map(rows.map((r) => [canonical(r.source_url), r]));
  const past = new Map(reviews.map((r) => [canonical(r.source_url), r]));
  const signatures = new Map<string, Set<string>>();
  function mark(k: string, url: string) {
    if (!signatures.has(k)) signatures.set(k, new Set());
    signatures.get(k)!.add(url);
  }
  for (const a of ads) mark(key(a.county, a.price), canonical(a.url));
  for (const r of rows)
    if (r.price)
      mark(key(r.county, r.price), canonical(r.source_url) || "existing");
  for (const r of reviews)
    if (r.county && r.price && r.review_status !== "rejected")
      mark(key(r.county, r.price), canonical(r.source_url));
  for (const p of paid) mark(key(p.county, p.approved_asking_price), "paid");
  const additions: Row[] = [],
    updates: { row: Row; price: number }[] = [],
    candidates: { ad: Ad; reason: string }[] = [];
  const stale = rows
    .filter(
      (r) =>
        r.source_name === market &&
        !r.publication_hold &&
        r.status === "available" &&
        checked.includes(r.county) &&
        !ads.some((a) => canonical(a.url) === canonical(r.source_url)),
    )
    .map((r) => r.source_ref);
  await pool(
    ads.sort((a, b) => a.url.localeCompare(b.url)),
    5,
    async (a) => {
      const url = canonical(a.url),
        old = byUrl.get(url),
        review = past.get(url);
      const hold = (reason: string) => {
        candidates.push({ ad: a, reason });
      };
      if (
        review?.review_status === "rejected" ||
        old?.publication_hold ||
        (old &&
          (old.status !== "available" ||
            old.inventory_class !== "market" ||
            old.source_name !== market))
      )
        return hold("prior hold");
      if (
        mismatches.has(a.county.replace(/ County$/, "")) ||
        /county series mismatch|source reports sold|ad no longer available/i.test(
          review?.reviewer_notes || "",
        )
      )
        return hold("series or status review");
      if (sold.has(key(a.county, a.price))) return hold("matching sold record");
      if (
        (signatures.get(key(a.county, a.price))?.size || 0) > 1 ||
        /possible duplicate/i.test(review?.reviewer_notes || "")
      )
        return hold("possible duplicate");
      try {
        const html = await get(a.url);
        const title = titleText(html.match(/<h1[^>]*>([^<]+)/i)?.[1] || "");
        const ask = money(
          html.match(/Asking price:\s*<span>([^<]+)/i)?.[1] || "",
        );
        if (
          !/Status<\/strong>\s*Active Listing/i.test(html) ||
          title !== a.title ||
          ask !== a.price ||
          !/quota/i.test(title) ||
          /business purchase required|under contract|no longer available/i.test(
            html.replace(/<[^>]*>/g, " "),
          )
        )
          return hold("detail review");
        if (old) {
          if (old.county !== a.county || old.license_type !== a.type)
            return hold("identity changed");
          updates.push({ row: old, price: a.price });
          return;
        }
        additions.push({
          county: a.county,
          price: a.price,
          source_url: a.url,
          source_ref:
            "MKT-" +
            createHash("sha256")
              .update(url)
              .digest("hex")
              .slice(0, 12)
              .toUpperCase(),
          publication_hold: false,
          status: "available",
          inventory_class: "market",
          license_type: a.type,
          source_name: market,
        });
      } catch {
        failures.push(a.url);
        hold("detail fetch failed");
      }
    },
  );
  return {
    checked,
    ads,
    excluded,
    failures,
    additions,
    updates,
    candidates,
    stale,
  };
}

async function rest<T>(
  path: string,
  method = "GET",
  body?: unknown,
  prefer = "return=representation",
): Promise<T[]> {
  const token = process.env.SUPABASE_SERVICE_ROLE_KEY,
    host = process.env.SUPABASE_URL;
  if (!host || !token) throw Error("Catalog storage unavailable");
  const response = await fetch(host + "/rest/v1/" + path, {
    method,
    headers: {
      apikey: token,
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
      Prefer: prefer,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok)
    throw Error(
      "Catalog storage " + path.split("?")[0] + " failed: " + response.status,
    );
  return response.json();
}
async function all<T>(path: string) {
  const out: T[] = [];
  for (let offset = 0; offset < 20000; offset += 500) {
    const page = await rest<T>(
      path + "&order=id.asc&limit=500&offset=" + offset,
    );
    out.push(...page);
    if (page.length < 500) return out;
  }
  throw Error("Catalog exceeded safe scan size");
}
function reader(until: number) {
  return async (url: string) => {
    const ms = Math.min(12000, until - Date.now());
    if (ms < 1000) throw Error("Catalog time limit");
    const res = await fetch(url, {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(ms),
      headers: {
        Accept: "text/html",
        "User-Agent":
          "FLLM-InventoryBot/1.0 (+https://www.floridaliquorlicensemarket.com)",
      },
    });
    if (!res.ok) throw Error("Catalog response " + res.status);
    return res.text();
  };
}
export async function runCatalog(runId: string | null) {
  const get = reader(Date.now() + 195000);
  const [rows, reviews, paid] = await Promise.all([
    all<Row>(
      "listings?select=source_url,source_name,source_ref,county,price,status,inventory_class,publication_hold,license_type",
    ),
    all<Review>(
      "listing_discovery_candidates?select=source_url,review_status,reviewer_notes,county,price",
    ),
    all<{ county: string; approved_asking_price: number | null }>(
      "listing_submissions?select=county,approved_asking_price&status=eq.approved",
    ),
  ]);
  const result = await scanCatalog(get, rows, reviews, paid);
  const now = new Date().toISOString();
  const previouslySeen = new Set(reviews.map((r) => canonical(r.source_url)));
  const queue = result.candidates
    .filter((x) => !previouslySeen.has(canonical(x.ad.url)))
    .map(({ ad, reason }) => ({
      source_name: market,
      source_id: "liquor-license-marketplace",
      source_url: ad.url,
      county: ad.county,
      title: ad.title,
      license_type: ad.type,
      price: ad.price,
      reason,
      last_run_id: runId,
      last_seen_at: now,
    }));
  const ignore = "resolution=ignore-duplicates,return=representation";
  if (queue.length)
    await rest(
      "listing_discovery_candidates?on_conflict=source_url",
      "POST",
      queue,
      ignore,
    );
  const fresh = result.additions.map((r) => ({
    ...r,
    dedupe_key: r.source_ref,
    price_label: label(r.price!),
    note: notice,
    image: "/assets/license-market/license-01.png",
    last_seen_at: now,
    updated_at: now,
  }));
  const added = fresh.length
    ? await rest<Row>("listings?on_conflict=dedupe_key", "POST", fresh, ignore)
    : [];
  const unchanged: string[] = [],
    changes: string[] = [];
  await pool(result.updates, 4, async ({ row, price }) => {
    if (row.price === price) {
      unchanged.push(row.source_ref!);
      return;
    }
    const where =
      "source_ref=eq." +
      encodeURIComponent(row.source_ref!) +
      "&source_url=eq." +
      encodeURIComponent(row.source_url!) +
      "&price=" +
      (row.price === null ? "is.null" : "eq." + row.price) +
      "&inventory_class=eq.market&publication_hold=eq.false&status=eq.available";
    const written = await rest<Row>("listings?" + where, "PATCH", {
      price,
      price_label: label(price),
      last_seen_at: now,
      updated_at: now,
    });
    if (written.length === 1) changes.push(row.source_ref!);
    else result.failures.push(row.source_ref!);
  });
  for (let offset = 0; offset < unchanged.length; offset += 40) {
    const batch = unchanged
      .slice(offset, offset + 40)
      .filter((x) => /^MKT-[A-F0-9]{12}$/.test(x));
    if (batch.length)
      await rest(
        "listings?inventory_class=eq.market&publication_hold=eq.false&status=eq.available&source_ref=in.(" +
          batch.join(",") +
          ")",
        "PATCH",
        { last_seen_at: now },
      );
  }
  return {
    counties: result.checked.length,
    eligibleCards: result.ads.length,
    excluded: result.excluded,
    added: added.length,
    refreshed: unchanged.length,
    changes,
    review: result.candidates.length,
    newReview: queue.length,
    stale: result.stale,
    failures: result.failures,
  };
}

// Never infer a sale from a removed page or replace a published price with a guess.
export async function refreshBrokerPrices() {
  const get = reader(Date.now() + 90000);
  const rows = await all<Row>(
    "listings?select=source_url,source_name,source_ref,county,price,status,inventory_class,publication_hold,license_type&source_name=eq.LiquorLicense.com&status=eq.available&inventory_class=eq.market&publication_hold=eq.false",
  );
  const failures: string[] = [],
    changes: string[] = [],
    review: string[] = [];
  let checked = 0,
    undisclosed = 0;
  await pool(rows, 4, async (row) => {
    const ref = row.source_ref;
    if (
      !ref ||
      !row.source_url ||
      !/^https:\/\/www\.liquorlicense\.com\/liquor-license\/[a-z0-9-]+\/?$/i.test(
        row.source_url,
      )
    ) {
      failures.push(ref || row.county);
      return;
    }
    try {
      const html = await get(row.source_url);
      const heading = titleText(html.match(/<h1[^>]*>([^<]+)/i)?.[1] || "");
      const raw = html.match(/<p class="prodprice">([^<]+)<\/p>/i)?.[1]?.trim();
      if (
        !raw ||
        !heading.startsWith(row.county.replace(/ County$/, "") + " ") ||
        !/4COP\/3PS/i.test(heading)
      )
        throw Error("Unexpected page");
      const ask = /price upon request/i.test(raw) ? null : money(raw);
      if (
        ask !== null &&
        (!Number.isSafeInteger(ask) || ask < 10000 || ask > 10000000)
      )
        throw Error("Invalid price");
      if (ask === null) undisclosed++;
      if (
        (ask === null && row.price !== null) ||
        /sold|under contract|no longer available/i.test(heading + " " + raw)
      ) {
        review.push(ref);
        return;
      }
      const changed = ask !== null && ask !== row.price;
      const now = new Date().toISOString();
      const patch = changed
        ? {
            price: ask,
            price_label: label(ask),
            updated_at: now,
            last_seen_at: now,
          }
        : { last_seen_at: now };
      const where =
        "source_ref=eq." +
        encodeURIComponent(ref) +
        "&source_url=eq." +
        encodeURIComponent(row.source_url) +
        "&price=" +
        (row.price === null ? "is.null" : "eq." + row.price) +
        "&inventory_class=eq.market&publication_hold=eq.false&status=eq.available";
      const written = await rest<Row>("listings?" + where, "PATCH", patch);
      if (written.length !== 1) throw Error("Concurrent change");
      checked++;
      if (changed) changes.push(ref);
    } catch {
      failures.push(ref);
    }
  });
  return { checked, undisclosed, changes, review, failures };
}
