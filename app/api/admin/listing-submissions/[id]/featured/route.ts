import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createFeaturedCheckout, cancelFeaturedRenewal, getFeaturedUpgradeStatus, FeaturedUpgradeError
} from "@/lib/seller-featured-upgrades";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
type Context={params:Promise<{id:string}>};
function errorResponse(error:unknown){
  if(error instanceof FeaturedUpgradeError) return NextResponse.json({error:error.message},{status:error.status});
  console.error("Featured billing operation failed:", error instanceof Error ? error.message : "unknown");
  return NextResponse.json({error:"Featured billing could not be reconciled. Do not create another checkout until reviewed."},{status:500});
}
export async function GET(_:Request, context:Context){
  if(!(await isAdminAuthenticated())) return NextResponse.json({error:"Unauthorized"},{status:401});
  try {const {id}=await context.params;return NextResponse.json({upgrade:await getFeaturedUpgradeStatus(id)});}catch(error){return errorResponse(error);}
}
export async function POST(request:Request, context:Context){
  if(!(await isAdminAuthenticated())) return NextResponse.json({error:"Unauthorized"},{status:401});
  const origin=request.headers.get("origin");
  if(!origin || (origin!==new URL(request.url).origin && origin!=="https://www.floridaliquorlicensemarket.com") ||
    !request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({error:"Invalid request."},{status:403});
  }
  try{
    const {id}=await context.params;
    const body=await request.json() as {action?:string;confirmed?:boolean};
    if(body.confirmed!==true) return NextResponse.json({error:"Confirm the seller's explicit request first."},{status:400});
    if(body.action==="create_checkout") return NextResponse.json(await createFeaturedCheckout(id));
    if(body.action==="cancel_renewal") return NextResponse.json({upgrade:await cancelFeaturedRenewal(id)});
    return NextResponse.json({error:"Unknown action."},{status:400});
  } catch(error){return errorResponse(error);}
}
