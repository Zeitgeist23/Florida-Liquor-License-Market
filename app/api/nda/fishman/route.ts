import {createHmac, randomUUID} from "node:crypto";
import {sendFllmEmail} from "@/lib/fllm-email";
import {agreement} from "@/lib/fishman-pdf";
import {readBuyer,ref,recipient,version} from "@/lib/fishman-nda";
export const runtime="nodejs";
const recent=new Map<string,number>();
const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
const fail=(status:number)=>Response.json({error:status},{status,headers});
export async function POST(req:Request){
  const origin=new URL(req.url).origin;
  if(req.headers.get("origin")!==origin || !req.headers.get("content-type")?.startsWith("application/json"))return fail(403);
  if(Number(req.headers.get("content-length"))>6000)return fail(413);
  const body=await req.json().catch(()=>null);
  if(!body || body.website!=="" || body.version!==version)return fail(400);
  const now=Date.now();
  for(const [key,expiry] of recent)if(expiry<now)recent.delete(key);
  const ip=req.headers.get("x-real-ip")||req.headers.get("x-forwarded-for")?.split(",")[0]||"local";
  const signing=body.action==="sign";
  if(!signing && body.action!=="review")return fail(400);
  const limit=String(signing)+":"+ip;
  if(recent.has(limit))return fail(429);
  let b;
  try{b=readBuyer(body.buyer)}catch{return fail(400)}
  const secret=process.env.FLLM_NDA_SECRET||process.env.GOOGLE_CLIENT_SECRET||process.env.RESEND_API_KEY;
  if(!secret)return fail(503);
  const ts=signing?body.ts:now;
  if(!Number.isSafeInteger(ts)||ts>now+10000||now-ts>1800000)return fail(409);
  const proof=createHmac("sha256",secret).update(JSON.stringify([version,ref,ts,b])).digest("hex");
  if(signing && (body.proof!==proof || body.signature!==b.name || body.consent!==true || now-ts<1500 || recent.has(proof)))return fail(409);
  recent.set(limit,now+(signing?60000:1200));
  const receipt=signing?{time:new Date(now).toISOString(),id:randomUUID()}:undefined;
  if(signing)recent.set(proof,now+1800000);
  try{
    const bytes=await agreement(b,receipt);
    if(receipt){
      const text="Hanna,\n\nA prospect electronically signed the NDA for "+ref+" on FLLM. The prospect-signed PDF is attached for your review. Reply to contact the prospect. Their identity and email are self-reported. Please handle any ID verification separately. The broker signature remains blank.\n\nRecord: "+receipt.id+"\n"+receipt.time;
      await sendFllmEmail({to:recipient,replyTo:b.email,subject:ref+" | Prospect-signed NDA for review",text,html:"<p>"+text.replaceAll("\n","<br>")+"</p>",attachments:[{fileName:ref+"-prospect-signed.pdf",contentType:"application/pdf",content:bytes}]});
    }
    return new Response(new Uint8Array(bytes),{headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":"attachment; filename="+ref+".pdf",...(receipt?{"X-Receipt":receipt.id}:{"X-Review":proof,"X-Time":String(ts)})}});
  }catch{return fail(502)}
}
