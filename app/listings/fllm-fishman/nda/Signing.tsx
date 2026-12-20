"use client";
import {brokerText} from "@/lib/broker-listing-languages";

import {useEffect,useState,useRef,type FormEvent} from "react";
import {fields,ref,recipient,version,clauses,capacity,intro,notice,readBuyer} from "@/lib/fishman-nda";
import "./nda.css";
export default function Signing({lang}:{lang:"es"|"en"|"ja"|"zh"}){
 const t=(a:string,b:string)=>brokerText(lang,a,b);
 const [review,setReview]=useState<{proof:string;ts:number;url:string}|null>(null);
 const [receipt,setReceipt]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const [problem,setProblem]=useState(false);
 const section=useRef<HTMLElement>(null);
 const lock=useRef(false);
 useEffect(()=>{if(review)section.current?.focus();return ()=>{if(review)URL.revokeObjectURL(review.url)}},[review]);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(lock.current||receipt||problem)return;
  const data=Object.fromEntries(new FormData(e.currentTarget));
  setError("");
  let buyer;
  try{buyer=readBuyer(data)}catch{setError(t("Check your name, email and phone. Use Latin characters and at least seven digits per phone number.","Revise su nombre, correo y teléfono. Use caracteres latinos y al menos siete dígitos por teléfono."));return}
  if(review && String(data.signature).trim()!==buyer.name){setError(t("Type your full name exactly as shown above.","Escriba su nombre completo tal como aparece arriba."));return}
  lock.current=true;setBusy(true);
  try{
   const res=await fetch("/api/nda/fishman",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({buyer,website:data.website,version,action:review?"sign":"review",ts:review?.ts,proof:review?.proof,consent:data.consent==="on"&&data.read==="on",signature:String(data.signature).trim()})});
   if(!res.ok){
    if(res.status===409){setReview(null);setError(t("Generate a fresh review before signing.","Genere otra vista previa antes de firmar."));return}
    if(res.status===429){setError(t("Please wait one minute before retrying.","Espere un minuto antes de volver a intentarlo."));return}
    throw Error();
   }
   const id=res.headers.get("X-Receipt"),proof=res.headers.get("X-Review");
   if(!res.headers.get("content-type")?.includes("application/pdf") || (review?!id:!proof))throw Error();
   const url=URL.createObjectURL(await res.blob());
   setReview({url,proof:proof||"",ts:Number(res.headers.get("X-Time"))});
   if(id)setReceipt(id);
  }catch{
    if(review)setProblem(true);
    setError(review?t("Delivery could not be confirmed. Contact Hanna before trying again.","No se pudo confirmar el envío. Consulte a Hanna antes de volver a intentarlo."):t("Cannot load your review. Try again or contact Hanna.","No se pudo generar el documento. Inténtelo de nuevo o contacte a Hanna."));
  }finally{setBusy(false);lock.current=false}
 }
 return <main className="fn" lang={lang==="zh"?"zh-Hans":lang}><div className="fnwrap">
 <div className="fnbar"><a href={(lang==="es"?"/es":"")+"/listings/fllm-fishman"+(lang==="ja"||lang==="zh"?"/"+lang:"")}>← {t("Back to listing","Volver al anuncio")}</a><span>FLLM · {ref}</span></div>
 <h1>{t("Review & sign the NDA","Revisar y firmar el acuerdo de confidencialidad")}</h1>
 <p>Hanna Fishman · VR Business Brokers · Boca Raton<br/><a href={"mailto:"+recipient}>{recipient}</a></p>
 {receipt&&review?<section ref={section} tabIndex={-1}><h2>{t("Submitted for broker review","Enviado para revisión de la corredora")}</h2>
 <p>{t("The email service accepted your signed PDF for delivery to Hanna. Save your copy now. Hanna will handle any next steps.","El servicio de correo aceptó su PDF firmado para enviarlo a Hanna. Guarde su copia ahora. Hanna le indicará los siguientes pasos.")}</p>
 <a className="fnbtn" download={ref+"-signed.pdf"} href={review.url}>{t("Download signed copy","Descargar copia firmada")}</a><p>{t("Receipt","Referencia")} · {receipt}</p></section>:
 <form onSubmit={submit}>
 <section><h2>1 · {t("Prospect details","Datos del interesado")}</h2>
 <p>{t("Your information goes to FLLM to prepare the PDF. Only the final signing step emails it to Hanna. Keep ID numbers out of this form. Arrange any ID check directly with her.","FLLM utiliza sus datos para preparar el PDF. Solo se envía a Hanna al firmar. No incluya números de identificación. Coordine la verificación con Hanna.")}</p>
 <input type="hidden" name="website" value=""/>
 <div className="fngrid">{fields.map(([key,en,sp,max,auto])=><label key={key}>{t(en,sp)}<input name={key} required={key!=="cell"} readOnly={!!review||busy} autoComplete={auto} type={key==="email"?"email":key==="phone"||key==="cell"?"tel":"text"} maxLength={max}/></label>)}</div></section>
 {!review?<button disabled={busy}>{busy?t("Preparing…","Preparando…"):t("Review completed NDA →","Revisar el acuerdo →")}</button>:<section ref={section} tabIndex={-1}>
 <h2>2 · {t("Read the agreement","Lea el acuerdo")}</h2>
 <p>{t("The agreement is in English. Check every clause, including the warranties in section 6. If any statement is inaccurate, stop and contact Hanna.","El acuerdo está en inglés. Revise todas las cláusulas, incluidas las declaraciones de la sección 6. Si alguna es incorrecta, no firme y contacte a Hanna.")}</p>
 <a href={review.url} download={ref+"-review.pdf"}>{t("Download your unsigned PDF","Descargar PDF sin firmar")}</a>
 <button type="button" className="fnedit" disabled={busy||problem} onClick={()=>{setReview(null);setError("");window.scrollTo(0,0)}}>{t("Edit details","Editar datos")}</button>
 <article lang="en"><h3>Standard Non-Disclosure Agreement (NDA)</h3><p>{intro} the prospect identified above, {capacity}</p><b>{ref} · Restaurants/Restaurant Asian</b>{clauses.map(c=><p key={c.slice(0,3)}><strong>{c.slice(0,c.indexOf("-",c.startsWith("5.")?22:0))}</strong> — {c.slice(c.indexOf("-",c.startsWith("5.")?22:0)+1)}</p>)}<small>{notice} · BBF-65 (11/14/23)</small></article>
 <h2>3 · {t("Electronic signature","Firma electrónica")}</h2>
 <label className="fncheck"><input type="checkbox" name="read" required/>{t("I have read and agree to all 12 clauses and confirm the prospect’s representations are true.","He leído y acepto las 12 cláusulas y confirmo la veracidad de mis declaraciones.")}</label>
 <label className="fncheck"><input type="checkbox" name="consent" required/>{t("I intend my typed name to be my electronic signature and authorize FLLM to email the signed PDF to Hanna Fishman at ","Acepto que mi nombre escrito sea mi firma electrónica y autorizo a FLLM a enviar el PDF firmado a Hanna Fishman a ")}{recipient}.</label>
 <label>{t("Type your full legal name to sign","Escriba su nombre legal completo para firmar")}<input name="signature" required autoComplete="off" maxLength={70}/></label>
 <button disabled={busy||problem}>{busy?t("Sending…","Enviando…"):t("Sign & email NDA to Hanna","Firmar y enviar el acuerdo a Hanna")}</button></section>}
 {error&&<p role="alert">{error}</p>}
 </form>}</div></main>
}
