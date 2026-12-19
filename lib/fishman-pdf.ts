import {PDFDocument, StandardFonts, rgb, type PDFFont} from "pdf-lib";
import {ref, intro, capacity, notice, clauses, fields, type Buyer} from "./fishman-nda";

export async function agreement(b:Buyer, receipt?:{time:string,id:string}) {
  const pdf=await PDFDocument.create();
  const regular=await pdf.embedFont(StandardFonts.Helvetica);
  const bold=await pdf.embedFont(StandardFonts.HelveticaBold);
  const navy=rgb(.035,.14,.23), teal=rgb(.02,.36,.39);
  pdf.setTitle(ref+" | "+(receipt?"Prospect-signed NDA":"Unsigned review"));
  let page=pdf.addPage([612,792]),y=0;
  function header(){
    page.drawRectangle({x:0,y:738,width:612,height:54,color:navy});
    page.drawText("FLLM    /    "+ref+"     •     "+(receipt?"PROSPECT SIGNED":"UNSIGNED REVIEW"),{x:38,y:759,size:11,font:bold,color:rgb(1,1,1)});
    y=715;
  }
  header();
  function next(){page=pdf.addPage([612,792]);header()}
  function line(s:string,font:PDFFont=regular,size=10){
    if(y<78)next();
    const scale=Math.min(size,size*535/Math.max(1,font.widthOfTextAtSize(s,size)));
    page.drawText(s,{x:38,y,size:scale,font,color:font===bold?teal:navy});
    y-=size+3;
  }
  function paragraph(s:string){
    let row="";
    for (const word of s.split(" ")) {
      const test=row?row+" "+word:word;
      if(regular.widthOfTextAtSize(test,10)>535 && row){line(row);row=word}else row=test;
    }
    if(row)line(row);
    y-=7;
  }
  line('Standard Non-Disclosure Agreement ("NDA")',bold,17);
  line("Restaurants/Restaurant Asian    |    VR Business Brokers Mergers and Acquisitions Boca Raton",bold);
  y-=6;
  paragraph(intro);
  line("Name: "+b.name,bold,11);
  line(capacity);
  for(const [key,label] of fields.slice(1))line(label+": "+(b[key]||"—"));
  y-=9;
  for(const c of clauses){
    if(y<125)next();
    const i=c.indexOf("-",c.startsWith("5.")?22:0);
    line(c.slice(0,i),bold,11);
    paragraph(c.slice(i+1));
  }
  if(y<285)next();
  y-=5;
  line("Prospect’s signature",bold,13);
  line(receipt?"/s/ "+b.name:"_______________________________________",bold,12);
  line("Today's date: "+(receipt?new Date(receipt.time).toLocaleDateString("en-US",{timeZone:"America/New_York"}):"________________"));
  line("Driver’s License or Passport Number: __________________________ (provide separately to broker)");
  if(receipt){
    line("Prospect consented to sign electronically and email this agreement to Hanna Fishman.");
    line("UTC: "+receipt.time+"     Record: "+receipt.id,regular,9);
    line("Email and identity self-reported. Broker signature pending.",regular,9);
  }
  y-=23;
  line("Broker’s or Agent’s Signature, on behalf of Broker: _______________________    Today’s Date: __________");
  line("BBF-1256029   Hanna Fishman   |   Agent for Selling Broker",bold);
  line("VR Business Brokers Mergers and Acquisitions Boca Raton");
  line("4722 NW Boca Raton Blvd C# 105, Boca Raton, Florida 33431 USA");
  line("Phone: (561) 756-9222    Cell: (561) 528-1433    Fax: (866) 908-6558    hanna@vrbocaraton.com",regular,9);
  const pages=pdf.getPages();
  pages.forEach((p,i)=>{
    p.drawText(notice,{font:regular,x:38,y:46,size:7,maxWidth:535,lineHeight:9,color:navy});
    p.drawText("BBF-65 (11/14/23)   /   FLLM electronic rendition                                           "+ref+"                           "+(i+1)+" of "+pages.length,{font:bold,size:8,x:38,y:16,color:teal});
  });
  return pdf.save();
}
