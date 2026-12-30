import "server-only";
import { getSubmissionById, type ListingSubmission } from "@/lib/listing-submission-store";
import { canonicalFloridaCountyName } from "@/lib/county-normalization";

const PRICE_ID = "price_1UsQwZ1LFXNUhoXjpJ0sFCXx";
const PRODUCT_TYPE = "seller_featured_monthly_v1";
const STRIPE_VERSION = "2026-12-16.endive";
const REQUIRED_EVENTS = ["checkout.session.async_payment_succeeded","checkout.session.completed","checkout.session.async_payment_failed","checkout.session.expired","customer.subscription.created","customer.subscription.updated","customer.subscription.deleted","customer.subscription.paused","customer.subscription.resumed","invoice.paid","invoice.payment_failed","charge.refunded","charge.dispute.created","radar.early_fraud_warning.created"];
const SITE = "https://www.floridaliquorlicensemarket.com";
const TABLE = "seller_featured_upgrades";
const OPEN_STATES = "in.(creating,checkout_open,pending,active,past_due)";
type UpgradeState = "creating" | "checkout_open" | "pending" | "active" | "past_due" | "canceled" | "expired";
type Upgrade = {
  id: string;
  listing_id: number;
  submission_id: string;
  source_ref: string;
  seller_email: string;
  state: UpgradeState;
  stripe_checkout_id: string | null;
  stripe_subscription_id: string | null;
  stripe_customer_id: string | null;
  stripe_latest_invoice_id: string | null;
  stripe_latest_charge_id: string | null;
  paid_through: string | null;
  cancel_at_period_end: boolean;
  risk_hold: boolean;
  risk_reason: string | null;
  created_at: string;
  updated_at: string;
};

type StripeId = string | { id: string } | null | undefined;
type Metadata = Record<string, string> | null | undefined;
type StripeSession = {
  id: string; url?: string | null; status?: string; mode?: string;
  payment_status?: string; subscription?: StripeId; customer?: StripeId;
  metadata?: Metadata; client_reference_id?: string; currency?: string; amount_total?: number;
};
type StripeSubscription = {
  id: string; status: string; metadata?: Metadata; customer?: StripeId; latest_invoice?: StripeId;
  cancel_at_period_end?: boolean; pause_collection?: unknown;
  items?: { data?: { price?: { id?: string; unit_amount?: number; currency?: string; recurring?: { interval?: string; interval_count?: number } }; quantity?: number; current_period_end?: number }[]; has_more?: boolean };
};
type Invoice = {
  id: string; status?: string; amount_paid?: number; currency?: string; customer?: StripeId;
  subscription?: StripeId; parent?: { subscription_details?: { subscription?: StripeId; metadata?: Metadata } };
  lines?: { data?: { amount?: number; currency?: string; quantity?: number; period?: { end?: number }; pricing?: { price_details?: { price?: StripeId } }; price?: StripeId }[]; has_more?: boolean };
};
type InvoicePayment = { invoice?: StripeId; status?: string; amount_paid?: number; currency?: string; payment?: { payment_intent?: StripeId; type?: string } };
type Charge = { id: string; status?: string; paid?: boolean; amount?: number; amount_refunded?: number; refunded?: boolean; disputed?: boolean; currency?: string; payment_intent?: StripeId };
type List<T> = { data: T[]; has_more?: boolean };
type StripeEvent = { type: string; data: { object: { id: string; metadata?: Metadata; charge?: StripeId; payment_intent?: StripeId; [key: string]: unknown } } };

export class FeaturedUpgradeError extends Error {
  constructor(message: string, public readonly status = 409) { super(message); }
}
const idOf = (value: StripeId) => typeof value === "string" ? value : value?.id || null;
const iso = () => new Date().toISOString();
const emailKey = (value: string | null | undefined) => (value || "").trim().toLowerCase();
const isUpgrade = (meta: Metadata) => meta?.product_type === PRODUCT_TYPE;
function validUuid(value: unknown): value is string { return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value); }

async function db<T>(table: string, filters: Record<string,string>, method="GET", body?: unknown): Promise<T[]> {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const root = process.env.SUPABASE_URL;
  if (!key || !root) throw new Error("Featured upgrade database unavailable.");
  const url = root.replace(/\/$/, "") + "/rest/v1/" + table + "?" + new URLSearchParams(filters);
  const res = await fetch(url, { method, headers: {
    apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json",
    Prefer: "return=representation",
  }, body: body === undefined ? undefined : JSON.stringify(body), cache:"no-store", signal: AbortSignal.timeout(12000) });
  if (!res.ok) {
    if (res.status === 409) throw new FeaturedUpgradeError("An upgrade or Checkout Session already exists. Refresh the listing and try again.");
    throw new Error("Featured upgrade database request failed (" + res.status + ").");
  }
  return await res.json() as T[];
}
async function stripe<T>(path: string, params?: URLSearchParams, idempotencyKey?: string): Promise<T> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe billing is unavailable.");
  const r = await fetch("https://api.stripe.com/v1/" + path, {
    method:params ? "POST" : "GET", headers:{
      Authorization:"Bearer "+key, "Stripe-Version":STRIPE_VERSION,
      ...(params ? {"Content-Type":"application/x-www-form-urlencoded"} : {}),
      ...(idempotencyKey ? {"Idempotency-Key":idempotencyKey} : {}),
    }, body:params, cache:"no-store", signal:AbortSignal.timeout(15000)
  });
  if (!r.ok) throw new Error("Featured upgrade Stripe request failed ("+r.status+").");
  return await r.json() as T;
}
async function byId(id: string) {
  if (!validUuid(id)) throw new Error("Invalid featured enrollment reference.");
  const rows = await db<Upgrade>(TABLE,{id:"eq."+id,select:"*",limit:"2"});
  if (rows.length !== 1) throw new Error("Featured enrollment not found.");
  return rows[0];
}
async function current(submissionId: string): Promise<Upgrade | null> {
  const rows = await db<Upgrade>(TABLE,{submission_id:"eq."+submissionId,state:OPEN_STATES,select:"*",limit:"2"});
  if (rows.length > 1) throw new Error("Conflicting featured enrollments.");
  return rows[0] || null;
}
async function patch(row: Upgrade, values: Partial<Upgrade>) {
  const rows = await db<Upgrade>(TABLE,{id:"eq."+row.id,updated_at:"eq."+row.updated_at,select:"*"},"PATCH",{...values,updated_at:iso()});
  if(rows.length!==1) throw new Error("Concurrent featured enrollment update; retry after re-reading.");
  return rows[0];
}
function publicStatus(row: Upgrade | null) {
  return row ? { state:row.state, paidThrough:row.paid_through, cancelAtPeriodEnd:row.cancel_at_period_end, riskHold:row.risk_hold } : null;
}
export async function getFeaturedUpgradeStatus(submissionId: string) {
  if (!validUuid(submissionId)) throw new FeaturedUpgradeError("Invalid submission.",400);
  return publicStatus(await current(submissionId));
}
function metadata(row: Upgrade) {
  return { product_type:PRODUCT_TYPE, enrollment_id:row.id, listing_id:String(row.listing_id), submission_id:row.submission_id, source_ref:row.source_ref };
}
function matchMetadata(row: Upgrade, meta: Metadata) {
  return Object.entries(metadata(row)).every(([key,value]) => meta?.[key] === value);
}
function selfDirected(s: ListingSubmission) {
  return s.status==="approved" && !!s.paidAt && !!s.approvedAt && !!s.liveListingRef && !!s.approvedLicenseType &&
    s.licenseType===s.approvedLicenseType && s.askingPrice!==null && s.approvedAskingPrice===s.askingPrice &&
    !!s.message?.includes("Sale method: Self-Directed Listing") &&
    !/Submission type: Independent Broker Marketplace Listing|Brokerage:|manually reconstructed/i.test(s.message||"");
}
type VerifiedListing = { id:number; source_ref:string; county:string; license_type:string; price:number|null; publication_hold:boolean; verification_expires_at:string; status:string; inventory_class:string };
async function eligible(s: ListingSubmission) {
  if (!selfDirected(s) || !emailKey(s.email)) throw new FeaturedUpgradeError("Only verified, paid, approved self-directed listings qualify.");
  const rows = await db<VerifiedListing>("listings",{
    select:"id,source_ref,county,license_type,price,publication_hold,verification_expires_at,status,inventory_class",
    source_ref:"eq."+s.liveListingRef,
    status:"eq.available",publication_hold:"eq.false",inventory_class:"eq.direct_seller",
    verification_expires_at:"gt."+iso(),limit:"2"
  });
  if(rows.length!==1 || rows[0].license_type!==s.approvedLicenseType || rows[0].price!==s.approvedAskingPrice ||
    canonicalFloridaCountyName(rows[0].county)!==canonicalFloridaCountyName(s.county)) {
    throw new FeaturedUpgradeError("No exact, currently verified and unheld listing record matches this approved submission. Do not enroll until reviewed.");
  }
  return rows[0];
}

export async function createFeaturedCheckout(submissionId: string) {
  if (!validUuid(submissionId)) throw new FeaturedUpgradeError("Invalid submission.",400);
  const s = await getSubmissionById(submissionId);
  if(!s) throw new FeaturedUpgradeError("Submission not found.",404);
  const listing = await eligible(s);
  const endpoint=await stripe<{status:string;url:string;enabled_events:string[]}>("webhook_endpoints/we_1UAYT51LFXNUhoXjMTTt7Akk");
  if(endpoint.status!=="enabled" || endpoint.url!==SITE+"/api/stripe/webhook" || (!endpoint.enabled_events.includes("*") && !REQUIRED_EVENTS.every(event=>endpoint.enabled_events.includes(event)))) throw new FeaturedUpgradeError("Featured billing is not ready: required Stripe webhooks are not enabled.");
  let row: Upgrade | null = await current(submissionId);
  if(row && (row.listing_id!==listing.id || row.source_ref!==listing.source_ref || row.seller_email!==emailKey(s.email)))
    throw new FeaturedUpgradeError("Listing or seller identity changed; review the existing upgrade.");
  if(row?.risk_hold) throw new FeaturedUpgradeError("Payment review required before any additional billing.");
  if(row?.stripe_subscription_id) throw new FeaturedUpgradeError("A subscription already exists for this listing.");
  if(row?.stripe_checkout_id) {
    const session = await stripe<StripeSession>("checkout/sessions/"+encodeURIComponent(row.stripe_checkout_id));
    if(!matchMetadata(row,session.metadata)) throw new Error("Existing featured Checkout does not match the enrollment.");
    if(session.status==="open" && session.url) return { checkoutUrl:session.url, ...publicStatus(row) };
    if(session.status!=="expired") throw new FeaturedUpgradeError("Checkout has completed or is processing; do not create a duplicate.");
    await patch(row,{state:"expired"});
    row=null;
  }
  if(!row) {
    const rows = await db<Upgrade>(TABLE,{select:"*"},"POST",{
      listing_id:listing.id,submission_id:s.id,source_ref:listing.source_ref,seller_email:emailKey(s.email),state:"creating"
    });
    if(rows.length!==1) throw new Error("Could not reserve exactly one featured enrollment.");
    row=rows[0];
  }
  const expires=Math.floor(Date.parse(row.created_at)/1000)+23*3600;
  if(expires*1000-Date.now()<30*60*1000) throw new FeaturedUpgradeError("An unresolved prior checkout needs manual review. Do not create another payment link.");
  const p=new URLSearchParams({
    mode:"subscription",customer_email:row.seller_email,
    client_reference_id:row.id,"line_items[0][price]":PRICE_ID,"line_items[0][quantity]":"1",
    "automatic_tax[enabled]":"false",allow_promotion_codes:"false",
    expires_at:String(expires),integration_identifier:"fllm-featured-hjdlrmqe",
    success_url:SITE+"/sell-your-license/featured?upgrade=received",
    cancel_url:SITE+"/sell-your-license/featured?upgrade=canceled",
    "custom_text[submit][message]":"Optional USD $14.95 monthly Featured upgrade for "+row.source_ref+". Renews until canceled. Request cancellation before the next renewal. The underlying ad must remain verified and eligible."
  });
  for(const [k,v] of Object.entries(metadata(row))) {
    p.set("metadata["+k+"]",v);
    p.set("subscription_data[metadata]["+k+"]",v);
  }
  const session=await stripe<StripeSession>("checkout/sessions",p,"fllm-monthly-featured-"+row.id);
  if(!session.url || !session.id || session.mode!=="subscription" || !matchMetadata(row,session.metadata)) throw new Error("Stripe did not return an exact featured Checkout.");
  const fresh=await byId(row.id);
  if(fresh.stripe_checkout_id && fresh.stripe_checkout_id!==session.id) throw new Error("Conflicting featured Checkout ID.");
  if(!fresh.stripe_checkout_id) row=await patch(fresh,{stripe_checkout_id:session.id,state:fresh.stripe_subscription_id?fresh.state:"checkout_open"});
  else row=fresh;
  return {checkoutUrl:session.url,...publicStatus(row)};
}

function subscriptionOf(invoice: Invoice) { return idOf(invoice.parent?.subscription_details?.subscription) || idOf(invoice.subscription); }
function exactItem(s: StripeSubscription) {
  const items=s.items?.data||[];
  return !s.items?.has_more && items.length===1 && items[0].quantity===1 &&
    items[0].price?.id===PRICE_ID && items[0].price?.unit_amount===1495 && items[0].price?.currency==="usd" &&
    items[0].price?.recurring?.interval==="month" && items[0].price?.recurring?.interval_count===1 ? items[0] : null;
}
async function risk(row: Upgrade, reason: string) {
  const fresh=await byId(row.id);
  if(!fresh.risk_hold) await patch(fresh,{risk_hold:true,risk_reason:reason});
}
async function syncSubscription(subscriptionId: string): Promise<boolean> {
  const sub=await stripe<StripeSubscription>("subscriptions/"+encodeURIComponent(subscriptionId));
  if(!isUpgrade(sub.metadata)) return false;
  const row=await byId(sub.metadata!.enrollment_id);
  if(!matchMetadata(row,sub.metadata) || (row.stripe_subscription_id && row.stripe_subscription_id!==sub.id)) {
    await risk(row,"Subscription identity conflict.");
    throw new Error("Featured subscription identity conflict.");
  }
  const customerId=idOf(sub.customer);
  const common: Partial<Upgrade>={stripe_subscription_id:sub.id,stripe_customer_id:customerId,cancel_at_period_end:sub.cancel_at_period_end===true};
  if(sub.status==="canceled" || sub.status==="incomplete_expired") {
    await patch(row,{...common,state:"canceled",paid_through:null});
    return true;
  }
  if(!customerId || (row.stripe_customer_id && row.stripe_customer_id!==customerId) || !exactItem(sub)) {
    await risk(row,"Subscription item or customer conflict.");
    throw new Error("Featured subscription does not match the fixed monthly product.");
  }
  const customer=await stripe<{email?:string;deleted?:boolean}>("customers/"+encodeURIComponent(customerId));
  if(customer.deleted || emailKey(customer.email)!==row.seller_email) {
    await risk(row,"Checkout customer email differs from the confirmed listing seller.");
    throw new Error("Featured customer does not match the confirmed seller.");
  }
  const latestInvoice=idOf(sub.latest_invoice);
  if(sub.status!=="active" || sub.pause_collection || !latestInvoice) {
    await patch(row,{...common,state:sub.status==="incomplete"?"pending":"past_due",paid_through:null,stripe_latest_invoice_id:latestInvoice});
    return true;
  }
  const invoice=await stripe<Invoice>("invoices/"+encodeURIComponent(latestInvoice));
  const line=invoice.lines?.data?.[0];
  const periodEnd=line?.period?.end;
  if(invoice.status!=="paid") {
    await patch(row,{...common,state:"past_due",paid_through:null,stripe_latest_invoice_id:latestInvoice});
    return true;
  }
  if(subscriptionOf(invoice)!==sub.id || idOf(invoice.customer)!==customerId || invoice.amount_paid!==1495 || invoice.currency!=="usd" ||
    invoice.lines?.has_more || invoice.lines?.data?.length!==1 || idOf(line?.pricing?.price_details?.price||line?.price)!==PRICE_ID ||
    line?.amount!==1495 || line?.currency!=="usd" || line?.quantity!==1 || typeof periodEnd!=="number" ||
    (typeof exactItem(sub)?.current_period_end==="number" && periodEnd!==exactItem(sub)?.current_period_end)) {
    await risk(row,"Paid invoice amount, product, customer, or service-period conflict.");
    throw new Error("Featured invoice terms do not match the agreed monthly fee.");
  }
  const payments=await stripe<List<InvoicePayment>>("invoice_payments?"+new URLSearchParams({invoice:latestInvoice,status:"paid",limit:"10"}));
  if(payments.has_more || payments.data.length!==1 || payments.data[0].amount_paid!==1495) {
    await risk(row,"Unable to confirm a single exact Stripe invoice payment.");
    throw new Error("Featured invoice payment is not uniquely confirmed.");
  }
  const piId=idOf(payments.data[0].payment?.payment_intent);
  if(!piId) { await risk(row,"Invoice has no verifiable Stripe PaymentIntent."); throw new Error("Featured invoice has no Stripe PaymentIntent."); }
  const pi=await stripe<{status?:string;amount_received?:number;currency?:string;latest_charge?:StripeId}>("payment_intents/"+encodeURIComponent(piId));
  const chargeId=idOf(pi.latest_charge);
  if(pi.status!=="succeeded" || pi.amount_received!==1495 || pi.currency!=="usd" || !chargeId) {
    await risk(row,"PaymentIntent not fully successful.");
    throw new Error("Featured intent is not confirmed as paid.");
  }
  const charge=await stripe<Charge>("charges/"+encodeURIComponent(chargeId));
  if(charge.status!=="succeeded" || !charge.paid || charge.amount!==1495 || charge.currency!=="usd" || charge.refunded || (charge.amount_refunded||0)>0 || charge.disputed) {
    await risk(row,"Charge refunded, disputed, or otherwise not confirmed.");
    return true;
  }
  // Do not reset risk_hold on a later renewal. Only a separately reviewed risk resolution may do so.
  await patch(row,{...common,state:"active",stripe_latest_invoice_id:latestInvoice,stripe_latest_charge_id:chargeId,paid_through:new Date(periodEnd*1000).toISOString()});
  return true;
}
async function riskEvent(event: StripeEvent): Promise<void> {
  const obj=event.data.object;
  const chargeId=event.type==="charge.refunded"?obj.id:idOf(obj.charge);
  if(!chargeId) throw new Error("Featured risk event is missing its charge ID.");
  const known=await db<Upgrade>(TABLE,{stripe_latest_charge_id:"eq."+chargeId,select:"*",limit:"2"});
  if(known.length>1) throw new Error("Conflicting featured charge IDs.");
  if(known.length===1) { await risk(known[0],event.type); return; }
  // Resolve older subscription invoices and out-of-order risk notices through the actual invoice payment.
  const charge=await stripe<Charge>("charges/"+encodeURIComponent(chargeId));
  const pi=idOf(charge.payment_intent);
  if(!pi) return;
  const payments=await stripe<List<InvoicePayment>>("invoice_payments?"+new URLSearchParams({"payment[type]":"payment_intent","payment[payment_intent]":pi,limit:"100"}));
  if(payments.has_more) throw new Error("Risk reconciliation requires invoice-payment pagination.");
  for (const payment of payments.data) {
    const invoiceId=idOf(payment.invoice);
    if(!invoiceId) continue;
    const invoice=await stripe<Invoice>("invoices/"+encodeURIComponent(invoiceId));
    const subscriptionId=subscriptionOf(invoice);
    if(!subscriptionId) continue;
    const subscription=await stripe<StripeSubscription>("subscriptions/"+encodeURIComponent(subscriptionId));
    if(!isUpgrade(subscription.metadata)) continue;
    const row=await byId(subscription.metadata!.enrollment_id);
    if(!matchMetadata(row,subscription.metadata)) throw new Error("Featured risk event identity conflict.");
    await risk(row,event.type);
  }
}

export async function handleFeaturedStripeEvent(event: StripeEvent): Promise<boolean> {
  const obj=event.data.object;
  if(event.type.startsWith("checkout.session.")) {
    const session=obj as unknown as StripeSession;
    if(!isUpgrade(session.metadata)) return false;
    const row=await byId(session.metadata!.enrollment_id);
    if(!matchMetadata(row,session.metadata) || session.client_reference_id!==row.id ||
       (row.stripe_checkout_id && row.stripe_checkout_id!==session.id)) {
      await risk(row,"Checkout session identity conflict.");
      throw new Error("Featured Checkout identity conflict.");
    }
    if(event.type==="checkout.session.expired") {
      if(!row.stripe_subscription_id && ["creating","checkout_open"].includes(row.state)) await patch(row,{state:"expired",stripe_checkout_id:session.id});
      return true;
    }
    if(!row.stripe_checkout_id) await patch(row,{stripe_checkout_id:session.id});
    const subscriptionId=idOf(session.subscription);
    if(subscriptionId) await syncSubscription(subscriptionId);
    // An unpaid Checkout never grants placement; sync checks the actual invoice and successful charge.
    return true;
  }
  if(event.type.startsWith("customer.subscription.")) {
    if(!isUpgrade(obj.metadata)) return true; // never route other subscriptions into one-time listing fulfillment
    await syncSubscription(obj.id);
    return true;
  }
  if(event.type==="invoice.paid" || event.type==="invoice.payment_failed") {
    const subId=subscriptionOf(obj as unknown as Invoice);
    if(subId) await syncSubscription(subId);
    return true;
  }
  if(["charge.refunded","charge.dispute.created","radar.early_fraud_warning.created"].includes(event.type)) {
    await riskEvent(event);
    return true;
  }
  return false;
}

export async function cancelFeaturedRenewal(submissionId: string) {
  if(!validUuid(submissionId)) throw new FeaturedUpgradeError("Invalid submission.",400);
  const row=await current(submissionId);
  if(!row) throw new FeaturedUpgradeError("No monthly upgrade exists.",404);
  if(!row.stripe_subscription_id) {
    if(!row.stripe_checkout_id) throw new FeaturedUpgradeError("Checkout creation needs reconciliation.");
    const session=await stripe<StripeSession>("checkout/sessions/"+encodeURIComponent(row.stripe_checkout_id));
    if(!matchMetadata(row,session.metadata)) throw new Error("Checkout identity mismatch.");
    if(session.status==="open") {
      await stripe<StripeSession>("checkout/sessions/"+encodeURIComponent(session.id)+"/expire",new URLSearchParams(),"fllm-expire-"+row.id);
      const fresh=await byId(row.id);
      if(!fresh.stripe_subscription_id && fresh.state!=="expired") await patch(fresh,{state:"expired"});
      return {state:"expired",paidThrough:null,cancelAtPeriodEnd:false,riskHold:false};
    }
    throw new FeaturedUpgradeError("Checkout is no longer open; wait for Stripe reconciliation before canceling.");
  }
  const sub=await stripe<StripeSubscription>("subscriptions/"+encodeURIComponent(row.stripe_subscription_id));
  if(!matchMetadata(row,sub.metadata)) throw new Error("Subscription identity mismatch.");
  if(sub.status!=="canceled" && !sub.cancel_at_period_end) {
    await stripe<StripeSubscription>("subscriptions/"+encodeURIComponent(sub.id),new URLSearchParams({cancel_at_period_end:"true",proration_behavior:"none"}),"fllm-cancel-"+row.id);
  }
  await syncSubscription(sub.id);
  return publicStatus(await byId(row.id));
}

// For marketplace rendering: return only IDs, references and paid-through dates.
// No publication/hold/verification columns or seller data are modified.
export async function getMonthlyFeaturedEntitlements() {
  const rows=await db<Pick<Upgrade,"listing_id"|"source_ref"|"paid_through">>(TABLE,{
    select:"listing_id,source_ref,paid_through",state:"eq.active",risk_hold:"eq.false",paid_through:"gt."+iso()
  });
  return new Map(rows.map(row=>[row.listing_id,row]));
}
