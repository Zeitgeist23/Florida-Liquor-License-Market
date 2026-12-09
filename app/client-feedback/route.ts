import { createHash } from "node:crypto";
import { sendFllmEmail } from "@/lib/fllm-email";
import { supabaseServiceSettings } from "@/lib/supabase-settings";

export const dynamic = "force-dynamic";
const headers = {"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"};
export function GET() {
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Client feedback | Florida Liquor License Market</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f3f6f9;color:#102b47;font:16px/1.5 system-ui,sans-serif}
main{max-width:650px;margin:4vh auto;background:white;padding:clamp(20px,5vw,44px);border-radius:18px;box-shadow:0 10px 36px #102b4710}
header{border-bottom:2px solid #b38842;padding-bottom:16px;margin-bottom:24px}img{width:174px;display:block}
h1{font: bold 34px Georgia,serif;margin:0}p{margin:8px 0 22px;color:#41566a}
fieldset{margin:0 0 22px;padding:0;border:0}legend,b{font-weight:650;padding:0;margin-bottom:8px}
label{cursor:pointer;display:flex;align-items:center;gap:10px}fieldset label{border:1px solid #d5dfe8;border-radius:9px;padding:9px 12px;margin:5px 0}
label:has(input:checked){background:#fff8e9;border-color:#b38842}input{accent-color:#102b47;width:18px;height:18px;flex:none}
span{color:#966717;min-width:92px;letter-spacing:2px}
textarea{width:100%;display:block;border:1px solid #a5b5c5;border-radius:9px;padding:12px;font:inherit;margin:6px 0 18px}
button{background:#102b47;color:white;border:0;border-radius:8px;padding:14px;width:100%;font:inherit;font-weight:bold;cursor:pointer;margin-top:18px}
button:disabled{opacity:.6}small{display:block;margin-top:10px;color:#47596d}a{color:#174d77}footer{margin-top:20px;font-size:14px}#error{color:#902600}
@media(max-width:520px){main{margin:0;border-radius:0}span{min-width:80px;letter-spacing:0}}
</style></head><body><main><header><img src="/assets/brand-sharp.svg" alt="Florida Liquor License Market"></header>
<h1 id="heading" tabindex="-1">How did we do?</h1>
<p id="intro">Thank you for choosing Florida Liquor License Market. Your feedback is optional and separate from payment.</p>
<form hidden><fieldset><legend>How satisfied were you with our service?</legend>
${["Very satisfied","Satisfied","Neutral","Dissatisfied","Very dissatisfied"].map((v,i)=>'<label><input required type="radio" name="rating" value="'+(5-i)+'"><span aria-hidden="true">'+'★'.repeat(5-i)+'☆'.repeat(i)+'</span>'+v+'</label>').join("")}
</fieldset>
<label for="comments"><b>Comments (optional)</b></label><textarea name="comments" id="comments" rows="4" maxlength="2000" placeholder="What went well? What could we improve?"></textarea>
<label><input type="checkbox" name="consent">I authorize Florida Liquor License Market to publish my comments as an anonymous testimonial on its website.</label>
<small>Leave this unchecked to keep your feedback private. Please omit names and confidential details.</small>
<button>Submit feedback</button><div id="error" role="alert"></div></form>
<noscript>Enable JavaScript to use this form.</noscript>
<footer>Questions? <a href="mailto:clientservices@floridaliquorlicensemarket.com">Contact Client Services</a></footer>
</main><script>
const token=location.hash.slice(1),form=document.querySelector('form'),button=document.querySelector('button'),heading=document.querySelector('h1'),intro=document.querySelector('#intro'),error=document.querySelector('#error');
if(/^[A-Za-z0-9_-]{43}$/.test(token)) form.hidden=false;
else intro.textContent='Please open the Leave Feedback link on your invoice to access your form.';
form.onsubmit=async e=>{
 e.preventDefault();button.disabled=true;button.textContent='Submitting…';error.textContent='';
 try{
 const fields=new FormData(form);
 const response=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,rating:Number(fields.get('rating')),comments:fields.get('comments'),consent:fields.has('consent')})});
 if(response.status===409){error.textContent='This link has already been used or is invalid. Please contact Client Services for help.';button.hidden=true;return}
 if(!response.ok||!(await response.json()).saved)throw Error();
 form.hidden=true;heading.textContent='Thank you!';intro.textContent='We received your feedback. We appreciate the time you took to share your experience.';heading.focus();
 }catch{error.textContent='We could not confirm your submission. Please try again or contact Client Services.';button.disabled=false;button.textContent='Submit feedback'}
};
</script></body></html>`,{headers:{...headers,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; img-src 'self'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}});
}

export async function POST(request: Request) {
  const fail=(status:number)=>Response.json({saved:false},{headers,status});
  if (!request.headers.get("content-type")?.startsWith("application/json") || Number(request.headers.get("content-length"))>20000) return fail(400);
  const data=await request.json().catch(()=>null);
  if(typeof data?.token!=="string" || !/^[A-Za-z0-9_-]{43}$/.test(data.token) ||
    !Number.isInteger(data.rating)||data.rating<1||data.rating>5||
    typeof data.comments!=="string"||data.comments.length>2000||typeof data.consent!=="boolean") return fail(400);
  const hash=createHash("sha256").update(data.token).digest("hex");
  const {url,key}=supabaseServiceSettings("Feedback storage unavailable");
  const endpoint=url+"/rest/v1/fllm_client_feedback?invite_hash=eq."+hash;
  const patch=(filter:string,body:object)=>fetch(endpoint+filter,{method:"PATCH",cache:"no-store",
    headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},body:JSON.stringify(body)});
  const comments=data.comments.trim();
  const saved=await patch("&submitted_at=is.null&select=reference",{rating:data.rating,comments,publish_consent:data.consent,submitted_at:new Date().toISOString()});
  if(!saved.ok)return fail(503);
  const [row]=await saved.json();
  if(!row)return fail(409);
  const message=["Invoice "+row.reference,"Satisfaction: "+data.rating+"/5","Anonymous testimonial permission: "+(data.consent?"Yes":"No"),"Comments:",comments||"(none)"].join("\n");
  try{
    await sendFllmEmail({to:"clientservices@floridaliquorlicensemarket.com",subject:"Client feedback | "+row.reference,text:message,html:"<p>"+message.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("\n","<br>")+"</p>",preferGmail:true});
    const logged=await patch("",{notified_at:new Date().toISOString()});
    if(!logged.ok)console.error("Feedback notification timestamp failed",row.reference);
  }catch{console.error("Review unnotified client feedback",row.reference)}
  return Response.json({saved:true},{headers});
}
