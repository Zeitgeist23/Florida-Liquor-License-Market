"use client";
import {useState,useEffect,useRef} from "react";
export default function Confirm(){
 const key=useRef("");
 const lock=useRef(false);
 const [state,set]=useState("loading");
 useEffect(()=>{key.current=window.location.hash.slice(1);set(/^[\w-]{43}$/.test(key.current)?"ready":"invalid")},[]);
 async function publish(){
  if(lock.current)return;
  lock.current=true;set("saving");
  try{
    const res=await fetch("/api/broker-approval/fishman",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:key.current,confirm:"FLLM-FISHMAN"})});
    set((await res.json()).state);
  }catch{set("retry")}finally{lock.current=false}
 }
 return <main style={{background:"#081f35",padding:"clamp(52px,10vw,120px) 20px",minHeight:"80vh",color:"white",font:"17px/1.65 Arial,sans-serif"}}>
 <section style={{maxWidth:640,margin:"auto",padding:"clamp(22px,4vw,40px)",background:"white",color:"#102d47",borderRadius:16}}>
 <strong style={{color:"#08616e"}}>FLLM · BBF-1256-47526</strong>
 <h1 style={{fontSize:31,lineHeight:1.2,color:"#07253e",margin:"16px 0"}}>{state==="live"?"Your ad is live":"Approve your complimentary ad"}</h1>
 <p>Hanna Fishman · VR Business Brokers</p>
 <p><strong>Boca Raton Japanese restaurant · $170,000</strong><br/>2COP beer and wine license</p>
 <p>{[["English",""],["Español","es"],["日本語","ja"],["简体中文","zh"],["NDA","nda"]].map(([name,k])=><a key={name} style={{display:"inline-block",color:"#08616e",textDecoration:"underline",marginRight:16}} href={(k==="es"?"/es":"")+"/listings/fllm-fishman"+(k&&k!=="es"?"/"+k:"")} target="_blank" rel="noreferrer">{name}</a>)}</p>
 {state==="live"?<p role="status">Thank you. All four language versions are public. FLLM has been notified.</p>:state==="invalid"?<p role="alert">Open the private approval link in your email or reply to James to request a new link.</p>:<>
 <p>By confirming, you authorize FLLM to publish these four versions and use the electronic NDA shown here. Restaurant inquiries and prospect-signed agreements go to hanna@vrbocaraton.com. There is no listing fee or commission sharing.</p>
 <p>For changes, reply to James instead of confirming.</p>
 {state==="notify"&&<p role="alert">Your ad is live. Please retry the notification or reply to James.</p>}
 {state==="retry"&&<p role="alert">We could not confirm the result. Please retry or contact James.</p>}
 <button disabled={state==="loading"||state==="saving"} onClick={publish} style={{background:"#ffcf67",color:"#08233c",padding:"16px 22px",borderRadius:8,border:0,fontWeight:700,fontSize:17,cursor:"pointer"}}>{state==="saving"?"Processing…":state==="notify"?"Retry notification":"Confirm & publish free"}</button></>}
 </section></main>
}