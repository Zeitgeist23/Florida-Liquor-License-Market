import { NextRequest, NextResponse } from "next/server";
import { beginDiscoveryRun, finishDiscoveryRun } from "@/lib/listing-discovery-log";
import { inspectAd, trusted, adId, type MarketAd } from "@/lib/quota-source-check";

export const dynamic = "force-dynamic";
export const maxDuration = 60;
const job = "quota-source-audit";

async function read<T>(path:string):Promise<T[]> {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const r = await fetch(process.env.SUPABASE_URL+"/rest/v1/"+path,{
    headers:{apikey:key,Authorization:"Bearer "+key},cache:"no-store",signal:AbortSignal.timeout(4500)
  });
  if(!r.ok) throw Error("Database read "+r.status);
  return r.json();
}

async function inspect(row:MarketAd, prior?:string) {
  if(!row.source_url) return {state:"missing URL"};
  try {
    let u = new URL(row.source_url);
    const original = u;
    const signal = AbortSignal.timeout(5700);
    for(let hop=0;hop<4;hop++){
      if(u.protocol!=="https:" || u.port || u.username || u.password || !trusted.has(u.hostname) ||
         u.hostname !== original.hostname) return {state:"unverified destination"};
      const r = await fetch(u,{redirect:"manual",cache:"no-store",signal,headers:{Accept:"text/html"}});
      const location = r.headers.get("location");
      if(r.status>=300 && r.status<400 && location){
        await r.body?.cancel();
        u = new URL(location,u);
        continue;
      }
      if(!r.ok) return {state:"HTTP "+r.status};
      if(adId(original.pathname)!==adId(u.pathname)) return {state:"redirect changed ad ID"};
      if(!adId(u.pathname) && original.pathname.replace(/\/$/,"")!==u.pathname.replace(/\/$/,""))
        return {state:"redirect changed URL"};
      if(!r.headers.get("content-type")?.includes("text/html")) return {state:"unexpected format"};
      const result=inspectAd(row,await r.text(),prior);
      if("verified" in result && result.verified && result.observed && !hop)
        return {...result,state:await correct(row,result.observed)};
      return result;
    }
    return {state:"redirect limit"};
  } catch {return {state:"fetch failed"};}
}

async function correct(row:MarketAd,amount:number) {
  if(!row.updated_at || !row.price || !row.source_ref || row.publication_hold) return "review required";
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const params=new URLSearchParams({select:"id,price,price_label",id:"eq."+row.id,
    source_ref:"eq."+row.source_ref,source_url:"eq."+row.source_url,county:"eq."+row.county,
    price:"eq."+row.price,updated_at:"eq."+row.updated_at,license_type:"eq."+row.license_type,
    publication_hold:"eq.false",inventory_class:"eq.market",status:"eq.available"});
  const now=new Date().toISOString(), label="$"+amount.toLocaleString("en-US");
  try {
    const r=await fetch(process.env.SUPABASE_URL+"/rest/v1/listings?"+params,{
      method:"PATCH",cache:"no-store",signal:AbortSignal.timeout(3500),
      headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},
      body:JSON.stringify({price:amount,price_label:label,updated_at:now,last_seen_at:now})});
    if(!r.ok)return "price write failed "+r.status;
    const rows=await r.json();
    return rows.length===1 && rows[0].id===row.id && rows[0].price===amount && rows[0].price_label===label
      ? "price corrected":"write conflict or unconfirmed";
  } catch {return "price write unconfirmed";}
}

// Separate audit lane. An unverified source must never mark a license sold or release a hold.
export async function GET(request:NextRequest) {
  const secret=process.env.CRON_SECRET;
  if(!secret || request.headers.get("authorization")!=="Bearer "+secret)
    return NextResponse.json({error:"Unauthorized"},{status:401});
  const run=await beginDiscoveryRun(job);
  if(!run) return NextResponse.json({error:"Audit log unavailable"},{status:503});
  const start=Date.now();
  const shard=new Date(start).getUTCHours()%12;
  try {
    const prior=new Map<number,string>();
    const history=await read<{summary:{checks?:{id:number;state:string;priorTitle?:string;title?:string}[]}}>(
      "listing_discovery_runs?select=summary&job_name=eq."+job+"&status=eq.succeeded&summary->>shard=eq."+shard+"&order=started_at.desc&limit=5");
    for(const h of history) for(const item of h.summary?.checks||[])
      if(!prior.has(item.id)){
        const baseline=item.priorTitle || (["match","price corrected","undisclosed"].includes(item.state)?item.title:undefined);
        if(baseline)prior.set(item.id,baseline);
      }
    const rows:MarketAd[]=[];
    for(let offset=0;;offset+=500){
      const page=await read<MarketAd>("listings?select=id,source_ref,county,source_url,price,license_type,publication_hold,updated_at&status=eq.available&inventory_class=eq.market&order=id.asc&limit=500&offset="+offset);
      rows.push(...page);
      if(page.length<500)break;
    }
    const batch=rows.filter(r=>r.id%12===shard);
    if(!rows.length) throw Error("No inventory returned");
    const checks:Record<string,unknown>[]=[];
    let index=0;
    await Promise.all(Array.from({length:5},async()=>{
      while(index<batch.length){
        const row=batch[index++];
        const finding=Date.now()-start>43000?{state:"time budget exceeded"}:await inspect(row,prior.get(row.id));
        checks.push({id:row.id,ref:row.source_ref,county:row.county,held:row.publication_hold,
          stored:row.price,priorTitle:prior.get(row.id),...finding});
      }
    }));
    const corrected=checks.filter(c=>c.state==="price corrected").length;
    const issues=checks.filter(c=>c.state!=="price corrected"&&c.state!=="match"&&c.state!=="undisclosed");
    const summary={shard,shards:12,total:rows.length,checked:checks.length,corrected,review:issues.length,checks};
    await finishDiscoveryRun(run,"succeeded",summary);
    return NextResponse.json({shard,checked:checks.length,corrected,review:issues.length});
  } catch(error) {
    await finishDiscoveryRun(run,"failed",{shard},error instanceof Error?error.message:"Audit failed");
    return NextResponse.json({error:"Audit failed"},{status:500});
  }
}
