import "server-only";
import {cache} from "react";
import {supabaseServiceSettings} from "@/lib/supabase-settings";
import type {BusinessQuotaListing} from "@/lib/business-quota-listings";

export const ad:BusinessQuotaListing={
  listingReference:"FLLM-FISHMAN", href:"/listings/fllm-fishman", county:"Palm Beach County",countyHref:"/counties/palm-beach",
  licenseType:"2COP Beer & Wine", licenseClass:"2cop", classification:"business_2cop",businessCategory:"Restaurant",cuisines:["Sushi"],
  title:"Boca Raton Japanese Restaurant + 2COP Beer & Wine License",businessType:"Japanese Restaurant",summaryBusinessType:"Japanese Restaurant",
  transactionType:"Business + 2COP License",packagePrice:"$170,000",packagePriceNumber:170000,allocatedLicenseValue:"Included",
  realEstateStatus:"lease_only",monthlyRentNumber:5933.60,leaseExpirationDate:"2031-04-30",brokerName:"Hanna Fishman",
  brokerage:"VR Business Brokers · Boca Raton",featured:true,listingTier:"featured",sourceVerification:"broker_authorized",publicationStatus:"published"
};
type Row={approved_at:string|null;notified_at:string|null};
export async function approvalRecord(filter="",change?:Partial<Row>):Promise<Row|undefined>{
  const {url,key}=supabaseServiceSettings("Approval service unavailable");
  const res=await fetch(url+"/rest/v1/fllm_broker_ad_approvals?listing_ref=eq.FLLM-FISHMAN&broker_email=eq.hanna%40vrbocaraton.com&select=approved_at,notified_at"+filter,{
    method:change?"PATCH":"GET",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"},
    body:change?JSON.stringify(change):undefined,cache:"no-store",signal:AbortSignal.timeout(6000)
  });
  if(!res.ok)throw Error("Approval service unavailable");
  return (await res.json() as Row[])[0];
}
export const isPublished=cache(async()=>{try{return Boolean((await approvalRecord())?.approved_at)}catch{return false}});
