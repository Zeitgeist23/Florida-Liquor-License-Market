import {createHash} from "node:crypto";
import {approvalRecord} from "@/lib/fishman-publication";
import {sendFllmEmail} from "@/lib/fllm-email";
export const dynamic="force-dynamic";
function result(status:number,state:string){return Response.json({state},{status,headers:{"Cache-Control":"no-store"}})}
export async function GET(){
 try{const row=await approvalRecord();return row?result(200,row.approved_at?"live":"pending"):result(503,"unavailable")}catch{return result(503,"unavailable")}
}
export async function POST(req:Request){
 if(req.headers.get("origin")!==new URL(req.url).origin||req.headers.get("content-type")!=="application/json"||Number(req.headers.get("content-length"))>512)return result(403,"invalid");
 const data=await req.json().catch(()=>null);
 if(data?.confirm!=="FLLM-FISHMAN"||typeof data.key!=="string"||!/^[\w-]{43}$/.test(data.key))return result(403,"invalid");
 const filter="&approval_digest=eq."+createHash("sha256").update(data.key).digest("hex");
 try{
  const current=await approvalRecord(filter);
  if(!current)return result(403,"invalid");
  if(current.notified_at)return result(200,"live");
  const row=current.approved_at?current:await approvalRecord(filter+"&approved_at=is.null",{approved_at:new Date().toISOString()});
  if(!row?.approved_at)return result(409,"retry");
  const text="The approval link issued to Hanna Fishman was confirmed at "+row.approved_at+". The complimentary $170,000 Boca Raton restaurant ad, BBF-1256-47526, and NDA workflow were approved for publication in English, Spanish, Japanese and Simplified Chinese. Restaurant inquiries go directly to Hanna. No fee or commission.\n\nhttps://www.floridaliquorlicensemarket.com/listings/fllm-fishman";
  try{
   await sendFllmEmail({to:"clientservices@floridaliquorlicensemarket.com",replyTo:"hanna@vrbocaraton.com",subject:"Approved and live | Hanna Fishman | FLLM-FISHMAN",text,html:"<p>"+text.replaceAll("\n","<br>")+"</p>"});
   await approvalRecord(filter,{notified_at:new Date().toISOString()});
  }catch{return result(502,"notify")}
  return result(200,"live");
 }catch{return result(503,"retry")}
}