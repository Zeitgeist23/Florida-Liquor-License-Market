// Compare the primary ad only. Category cards and similar listings are not evidence.
export type MarketAd = {
  id: number; source_ref: string; county: string; source_url: string | null;
  price: number | null; license_type: string; publication_hold: boolean; updated_at?: string;
};
export const trusted = new Set(["www.bizbuysell.com","www.bizquest.com","liquorlicenseauctioneers.com",
  "www.liquorlicense.com","liquorlicensemarketplace.com","www.liquorlicenseagents.com",
  "us.businessesforsale.com","www.floridaliquorlicensesales.com"]);
const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]/g,"");
const plain = (v: string) => v.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi," ")
  .replace(/<[^>]*>/g," ").replace(/&(?:nbsp|amp|ndash|mdash|#160);/gi," ")
  .replace(/&#(?:36|x24);/gi,"$").replace(/\s+/g," ").trim();
export function adId(path: string) {
  return path.match(/\/(?:BW)?(\d{6,})\/?$/i)?.[1] || "";
}
export function inspectAd(row: MarketAd, html: string, previous?: string) {
  const url = new URL(row.source_url!);
  const title = plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
    || html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").slice(0,200);
  const body = plain(html.split(/<body\b[^>]*>/i).pop() || "").split(/similar listings|related listings|you may also like/i)[0];
  const idx = body.indexOf(title);
  const main = body.slice(idx >= 0 && title ? idx : 0).slice(0,5200);
  const result = (state:string, observed?:number|null) => ({state,title,observed});
  if (/captcha|access denied|just a moment|verify you are human/i.test(title) || !body) return result("blocked");
  if (/presently no auctions found for your search/i.test(body)) return result("empty auction inventory");
  if (/^(?:listing (?:no longer available|removed|expired)|page not found)/i.test(title) ||
      /(?:this (?:listing|ad|license)|listing status|status)\s*:?\s*(?:has been |is )?(?:sold\b|under contract|under offer|withdrawn|expired|no longer available|off market)/i.test(main) ||
      /^(?:sold|under contract|under offer)\b/i.test(main.slice(title.length).trim()) ||
      /^(sold|under offer|under contract)\b/i.test(title)) return result("unavailable or pending");
  const id = adId(url.pathname);
  const found = main.match(/(?:Ad\s*#|Listing ID)\s*:?\s*(?:BW)?(\d{6,})/i)?.[1];
  if (id && found && id !== found) return result("ad ID changed");
  if (/bizbuysell|bizquest/.test(url.hostname) && !id) return result("category URL");
  if (/\/counties\/.*\/types\//.test(url.pathname)) return result("auction index");
  const county = norm(row.county.replace(/ County$/i,""));
  const heading = norm(title);
  if (/\bcounty\b/i.test(title) && !heading.includes(county)) return result("county changed");
  if (!/liquor|quota|4\s*cop|3\s*ps/i.test(title)) return result("title or product changed");
  if (!norm(main+" "+title).includes(county)) return result("county unverified");
  if (/\b(?:SFS|SRX|2COP)\b/i.test(title) && !/quota/i.test(title)) return result("license type changed");
  const price = main.match(/(?:asking price|current price|seller asking price)\s*:?\s*\$\s*([\d,]+)/i)?.[1]
    || main.match(/\$\s*([\d,]+)\s+asking price for/i)?.[1]
    || plain(html.match(/<p\b[^>]*class=["']prodprice["'][^>]*>([\s\S]*?)<\/p>/i)?.[1]||"").match(/\$\s*([\d,]+)/)?.[1];
  const ask = Number(price?.replace(/,/g,""));
  const changed = previous && norm(previous.replace(/\$[\d,.]+/g,"")) !== norm(title.replace(/\$[\d,.]+/g,""));
  if (Number.isSafeInteger(ask) && ask >= 1000 && ask <= 10000000) {
    if (ask !== row.price) {
      const detail = result(changed ? "title and price changed" : "price changed",ask);
      const tokens = (s:string)=>" "+s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()+" ";
      const board = (url.hostname==="www.bizbuysell.com" && /^\/(?:business-asset|business-opportunity)\/[^/]+\/\d+\/?$/i.test(url.pathname)) ||
        (url.hostname==="www.bizquest.com" && /^\/(?:asset-sales|business-for-sale)\/[^/]+\/BW\d+\/?$/i.test(url.pathname));
      const ids = Array.from(main.matchAll(/(?:Ad\s*#|Listing ID)\s*:?\s*(?:BW)?(\d{6,})/gi), m=>m[1]);
      const agent = url.hostname==="www.liquorlicenseagents.com" &&
        /^\/florida\/[^/]+\/(?:4cop|3ps)\/[a-z]+-\d+\/?$/i.test(url.pathname) &&
        tokens(main).includes(tokens(url.pathname.split("/").filter(Boolean).pop()!));
      const amounts = Array.from(main.matchAll(/\$\s*([\d,.]+)\s*([km])?\b/gi),
        m=>Number(m[1].replace(/,/g,""))*(!m[2]?1:m[2].toLowerCase()==="k"?1000:1000000));
      const product = (s:string):string[]=>s.toLowerCase().replace(/[\s-]/g,"").match(/4cop|3ps/g)||[];
      const types = product(row.license_type);
      const verified = !changed && !row.publication_hold && !!row.price && url.protocol==="https:" &&
        !url.search && !url.port && !url.username && !url.password &&
        ((board && !!id && ids.length>0 && ids.every(v=>v===id)) || agent) &&
        idx>=0 && !!title && tokens(title).includes(tokens(row.county.replace(/ County$/i,""))) &&
        types.length>0 && types.some(t=>product(title).includes(t)) &&
        !/sold\b|pending|under (?:offer|contract)|withdrawn|inactive|not available|off market|expired|no longer|lease only|sfs\b|srx\b|business purchase required|price upon request|captcha|access denied/i.test(main) &&
        /(?:asking|current) price\s*:?\s*\$\s*(?:\d{1,3}(?:,\d{3})+|\d{4,})(?![\d,.kKmM])/i.test(main) &&
        amounts.length>0 && amounts.every(v=>v===ask);
      return {...detail,verified};
    }
    return result(changed ? "title changed" : "match",ask);
  }
  if (/price upon request/i.test(main)) return result(changed ? "title changed" : row.price === null ? "undisclosed" : "price removed",null);
  return result(changed ? "title changed" : "price unverified");
}
