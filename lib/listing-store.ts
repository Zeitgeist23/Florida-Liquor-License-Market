import "server-only";

import { santaRosaFeaturedRef } from "@/lib/public-quota-details";
import { getMonthlyFeaturedEntitlements } from "@/lib/seller-featured-upgrades";

import { type Listing } from "@/data/listings";
import { standaloneQuotaListings } from "@/lib/business-quota-listings";
import { canonicalFloridaCountyName } from "@/lib/county-normalization";
import {
  resolveListingInventoryClass,
  withListingInventoryClass,
  type ClassifiedListing,
  type ListingInventoryClass,
  type ListingWithInventoryClass,
} from "@/lib/listing-inventory-class";
import {
  listApprovedMarketplaceSubmissions,
  type ListingSubmission,
} from "@/lib/listing-submission-store";
import {
  isPrivateSubmissionReference,
  isRetiredSantaRosaReference,
  publicListingReference,
} from "@/lib/public-listing-reference";

function normalizeListing(
  listing: ListingWithInventoryClass,
): ClassifiedListing {
  return withListingInventoryClass({
    ...listing,
    county: canonicalFloridaCountyName(listing.county),
  });
}

// These two seller-confirmed duplicate ads are superseded by the featured Santa Rosa listing.
const supersededSantaRosaAds = new Set(["FLLM-026", "FLLM-100"]);

function listingKey(listing: ListingWithInventoryClass) {
  const county = canonicalFloridaCountyName(listing.county);
  return (
    listing.sourceRef ||
    `${county}|${listing.type}|${listing.price ?? listing.priceLabel}`
  );
}

export function dedupeListings(
  input: ListingWithInventoryClass[],
): ClassifiedListing[] {
  const deduped: ClassifiedListing[] = [];
  const keyToIndex = new Map<string, number>();

  input.map(normalizeListing).forEach((listing) => {
    const keys = identityKeys(listing);
    const existingIndex = keys
      .map((key) => keyToIndex.get(key))
      .find((index): index is number => index !== undefined);

    if (existingIndex === undefined) {
      const index = deduped.push(listing) - 1;
      keys.forEach((key) => keyToIndex.set(key, index));
      return;
    }

    const existingKeys = identityKeys(deduped[existingIndex]);
    deduped[existingIndex] = listing;
    [...existingKeys, ...keys].forEach((key) =>
      keyToIndex.set(key, existingIndex),
    );
  });

  return deduped;
}

function databaseConfigured() {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

function headers(extra: HeadersInit = {}): HeadersInit {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

type ListingRow = {
  id: number;
  county: string;
  license_type: Listing["type"];
  price: number | null;
  price_label: string;
  source_ref: string | null;
  source_name: string | null;
  source_url: string | null;
  note: string | null;
  image: string;
  status: "available" | "sold";
  publication_hold?: boolean;
  verification_expires_at?: string | null;
  pinned_on_listings_page?: boolean;
  inventory_class?: ListingInventoryClass | null;
};

function rowToListing(row: ListingRow): ClassifiedListing {
  const wasPrivateSubmissionReference = isPrivateSubmissionReference(
    row.source_ref,
  );
  const sourceRef =
    row.source_ref && wasPrivateSubmissionReference
      ? publicListingReference({ submissionRef: row.source_ref })
      : row.source_ref && isRetiredSantaRosaReference(row.source_ref) ? santaRosaFeaturedRef : row.source_ref;
  return normalizeListing({
    county: row.county,
    type: row.license_type,
    price: row.price,
    priceLabel: row.price_label,
    pinnedOnListingsPage: row.pinned_on_listings_page === true,
    sourceRef:
      row.status === "available" ? (sourceRef ?? undefined) : undefined,
    sourceName: row.source_name ?? undefined,
    sourceUrl: sourceRef === santaRosaFeaturedRef ? undefined : row.source_url ?? undefined,
    note: sourceRef === santaRosaFeaturedRef ? undefined : row.note ?? undefined,
    image: row.image,
    inventoryClass:
      row.inventory_class ??
      (wasPrivateSubmissionReference ? "direct_seller" : undefined),
  });
}

function approvedSubmissionToListing(
  submission: ListingSubmission,
): ClassifiedListing | null {
  if (!submission.approvedLicenseType) return null;

  const price = submission.approvedAskingPrice;
  const priceLabel =
    price === null
      ? "Price Undisclosed"
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(price);

  return normalizeListing({
    county: submission.county,
    type: submission.approvedLicenseType,
    price,
    priceLabel,
    sourceRef: publicListingReference(submission),
    sourceName: isThirdPartyBrokerSubmission(submission)
      ? marketplaceSubmissionBrokerage(submission) || "Independent Listing Broker"
      : "Florida Liquor License Market",
    note: marketplaceSubmissionDisclosure(submission),
    image: "/assets/license-market/license-01.png",
    inventoryClass: isThirdPartyBrokerSubmission(submission) ? "market" : "direct_seller",
    licenseStatus: submission.licenseStatus || undefined,
    preferredTiming: submission.preferredTiming || undefined,
    publishedAt: submission.approvedAt || undefined,
    featuredUntil: activeFeaturedUntil({
      submission_ref: submission.submissionRef,
      license_status: submission.licenseStatus,
      preferred_timing: submission.preferredTiming,
      message: submission.message,
      approved_at: submission.approvedAt,
    }),
  });
}

function submissionMessageValue(message: string | null, label: string) {
  if (!message) return null;
  const line = message.split("\n").find((entry) => entry.startsWith(`${label}:`));
  return line?.slice(label.length + 1).trim() || null;
}

export function marketplaceSubmissionDisclosure(submission: ListingSubmission) {
  const isBrokerListing = isThirdPartyBrokerSubmission(submission);

  if (!isBrokerListing) {
    return "Direct seller listing submitted to Florida Liquor License Market. Availability, license status, price and transfer terms remain subject to confirmation.";
  }

  const brokerage = marketplaceSubmissionBrokerage(submission) || "an independent brokerage";

  return `Featured third-party broker listing submitted to Florida Liquor License Market by ${submission.fullName} of ${brokerage}. The seller is represented by the identified independent listing broker. Florida Liquor License Market is a marketplace and is not acting as the seller's broker or transaction representative. Availability, license status, price and transfer terms remain subject to confirmation with the listing broker.`;
}

export function isThirdPartyBrokerSubmission(submission: ListingSubmission) {
  const publicReference = publicListingReference(submission).trim().toUpperCase();

  return Boolean(
    publicReference === "FLLM-022" ||
    submission.message?.includes("Submission type: Independent Broker Marketplace Listing") ||
    submission.message?.includes("Independent broker listing represented by") ||
    submission.message?.includes("Buyer inquiry routing:") ||
    submission.message?.includes("Brokerage:"),
  );
}

export function marketplaceSubmissionBrokerage(submission: ListingSubmission) {
  return submissionMessageValue(submission.message, "Brokerage");
}

export function marketplaceSubmissionBusinessType(submission: ListingSubmission) {
  const value = submissionMessageValue(submission.message, "Business type");
  return value && !/^not applicable$/i.test(value) ? value : null;
}

export function marketplaceSubmissionOfferingStructure(submission: ListingSubmission) {
  return submissionMessageValue(submission.message, "Offering structure");
}

export function marketplaceSubmissionListingOption(submission: ListingSubmission) {
  return submissionMessageValue(submission.message, "Listing option");
}

export function isBrokerBusinessPackageSubmission(submission: ListingSubmission) {
  if (!isThirdPartyBrokerSubmission(submission)) return false;
  const businessType = marketplaceSubmissionBusinessType(submission);
  const purchaseRequired = submissionMessageValue(submission.message, "Business purchase required");
  const packagePrice = submissionMessageValue(
    submission.message,
    "Total business + license package asking price",
  );
  return Boolean(
    businessType ||
    /^(yes|optional)/i.test(purchaseRequired || "") ||
    (packagePrice && !/^not applicable$/i.test(packagePrice)),
  );
}

type ApprovedListingDetailsRow = {
  submission_ref: string;
  license_status: string | null;
  preferred_timing: string | null;
  message: string | null;
  approved_at: string | null;
};

async function getApprovedListingDetails() {
  const response = await fetch(
    `${process.env.SUPABASE_URL}/rest/v1/listing_submissions?status=eq.approved&select=submission_ref,license_status,preferred_timing,message,approved_at`,
    { headers: headers(), cache: "no-store" },
  );
  if (!response.ok) {
    console.error(`Approved listing details read failed: ${response.status}`);
    return new Map<string, ApprovedListingDetailsRow>();
  }
  const rows = (await response.json()) as ApprovedListingDetailsRow[];
  return new Map(
    rows.flatMap((row) => [
      [row.submission_ref, row] as const,
      [publicListingReference({ submissionRef: row.submission_ref }), row] as const,
    ]),
  );
}

const editorialFeaturedUntil = new Map([
  ["FLLM-168405", "2026-09-30T23:59:59.000Z"],
]);

function activeFeaturedUntil(details: ApprovedListingDetailsRow | undefined) {
  if (!details) return undefined;

  const publicReference = publicListingReference({
    submissionRef: details.submission_ref,
  });
  const editorialExpiry = editorialFeaturedUntil.get(publicReference);
  if (
    editorialExpiry &&
    new Date(editorialExpiry).getTime() > Date.now()
  ) {
    return editorialExpiry;
  }

  if (
    !details.approved_at ||
    !/^Listing option: Featured (?:Broker|Self-Directed) Listing — \$24\.95\s*$/m.test(details.message || "")
  ) {
    return undefined;
  }

  const expiresAt = new Date(details.approved_at);
  if (Number.isNaN(expiresAt.getTime())) return undefined;
  expiresAt.setUTCDate(expiresAt.getUTCDate() + 30);
  return expiresAt.getTime() > Date.now() ? expiresAt.toISOString() : undefined;
}

function identityKeys(
  listing: Pick<
    Listing,
    "county" | "type" | "price" | "priceLabel" | "sourceRef" | "sourceUrl"
  >,
): string[] {
  const county = canonicalFloridaCountyName(listing.county).toLowerCase();
  const keys: string[] = [];
  if (listing.sourceRef)
    keys.push(`ref:${listing.sourceRef.trim().toLowerCase()}`);
  if (listing.sourceUrl)
    keys.push(
      `url:${listing.sourceUrl.trim().toLowerCase().replace(/\/+$/, "")}`,
    );
  if (keys.length === 0)
    keys.push(
      `signature:${county}|${listing.type}|${listing.price ?? listing.priceLabel}`,
    );
  return keys;
}



function listingToRow(listing: ListingWithInventoryClass) {
  const classified = normalizeListing(listing);
  return {
    dedupe_key: listingKey(classified),
    county: classified.county,
    license_type: classified.type,
    price: classified.price,
    price_label: classified.priceLabel,
    source_ref: classified.sourceRef ?? null,
    source_name: classified.sourceName ?? null,
    source_url: classified.sourceUrl ?? null,
    note: classified.note ?? null,
    image: classified.image,
    status: classified.sourceRef ? "available" : "sold",
    inventory_class: classified.inventoryClass,
    last_seen_at: new Date().toISOString(),
  };
}

function isMissingInventoryClassError(message: string): boolean {
  return /inventory_class/i.test(message);
}

function withoutInventoryClass<
  T extends { inventory_class: ListingInventoryClass },
>(row: T) {
  const { inventory_class: _inventoryClass, ...legacyRow } = row;
  return legacyRow;
}

async function upsertRows(input: ListingWithInventoryClass[]) {
  if (!databaseConfigured() || input.length === 0) return;

  const rows = input.map(listingToRow);
  const endpoint = `${process.env.SUPABASE_URL}/rest/v1/listings?on_conflict=dedupe_key`;
  const requestHeaders = headers({
    Prefer: "resolution=merge-duplicates,return=minimal",
  });

  let response = await fetch(endpoint, {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify(rows),
    cache: "no-store",
  });

  if (response.ok) return;

  const firstError = await response.text();
  let finalStatus = response.status;
  let finalError = firstError;

  // Keep the deployment backward-compatible until the inventory_class SQL
  // migration is applied to an existing Supabase project. Runtime listings are
  // still classified immediately; persistence begins as soon as the column exists.
  if (isMissingInventoryClassError(firstError)) {
    response = await fetch(endpoint, {
      method: "POST",
      headers: requestHeaders,
      body: JSON.stringify(rows.map(withoutInventoryClass)),
      cache: "no-store",
    });
    if (response.ok) return;
    finalStatus = response.status;
    finalError = await response.text();
  }

  throw new Error(
    `Listing database upsert failed: ${finalStatus} ${finalError || firstError}`,
  );
}

async function readListingRows(): Promise<ListingRow[]> {
  const baseFields =
    "id,county,license_type,price,price_label,source_ref,source_name,source_url,note,image,status";
  const fields = baseFields + ",inventory_class,publication_hold,verification_expires_at";
  const endpoint = process.env.SUPABASE_URL + "/rest/v1/listings";
  let response = await fetch(
    `${endpoint}?select=${fields},pinned_on_listings_page&order=created_at.asc`,
    { headers: headers(), cache: "no-store" },
  );

  if (response.ok) return (await response.json()) as ListingRow[];

  let firstError = await response.text();
  if (firstError.includes("pinned_on_listings_page")) {
    response = await fetch(`${endpoint}?select=${fields}&order=created_at.asc`, {
      headers: headers(), cache: "no-store",
    });
    if (response.ok) return (await response.json()) as ListingRow[];
    firstError = await response.text();
  }
  throw new Error("Cannot verify listing publication eligibility: "+response.status);
}

// Approval/payment alone cannot substantiate a listing. Match the submitted terms,
// require an actual seller submission or certified individual broker advertisement,
// and never let an approved submission bypass a hold on its database record.
function confirmedSubmission(s: ListingSubmission) {
  if (s.status !== "approved" || !s.approvedAt || !s.liveListingRef ||
      !s.county || !s.email || !s.approvedLicenseType || s.licenseType !== s.approvedLicenseType ||
      !s.askingPrice || s.approvedAskingPrice !== s.askingPrice ||
      !s.message || /manually reconstructed|not available|withdrawn|under contract|sale pending|\bsold\b/i.test(s.licenseStatus+" "+s.message.slice(0,80))) return false;
  if (isThirdPartyBrokerSubmission(s)) {
    return s.message.includes("Broker authority and accuracy certification: Accepted") &&
      s.message.includes("Business purchase required: No") &&
      /Business type: Not applicable/i.test(s.message);
  }
  return s.message.includes("Sale method: Self-Directed Listing");
}

export async function getMarketplaceListings(): Promise<ClassifiedListing[]> {
  if (!databaseConfigured()) return [];
  try {
    const rows = await readListingRows();
    const databaseRefs = new Set(rows.flatMap(r => [r.source_ref, rowToListing(r).sourceRef]));
    const approvedSubmissions = await listApprovedMarketplaceSubmissions().catch(() => []);
    const approvedListings = approvedSubmissions
      .filter(s => confirmedSubmission(s) && !databaseRefs.has(publicListingReference(s)) &&
        !databaseRefs.has(s.submissionRef) && !databaseRefs.has(s.liveListingRef || ""))
      .map(approvedSubmissionToListing)
      .filter((listing): listing is ClassifiedListing => Boolean(listing));
    const approvedDetails = await getApprovedListingDetails().catch(() => new Map<string, ApprovedListingDetailsRow>());
    const monthlyFeatured = await getMonthlyFeaturedEntitlements().catch(error => {
      console.error("Monthly Featured entitlements unavailable:",error);
      return new Map<number,{listing_id:number;source_ref:string;paid_through:string|null}>();
    });
    const databaseListings: ClassifiedListing[] = rows.filter((row) => row.publication_hold === false && row.status === "available" && !!row.source_ref && Date.parse(row.verification_expires_at || "") > Date.now() && !supersededSantaRosaAds.has(row.source_ref ?? "")).map((row) => {
      const listing = rowToListing(row);
      const details = row.source_ref
        ? approvedDetails.get(row.source_ref)
        : undefined;
      const entitlement = monthlyFeatured.get(row.id);
      const monthlyExpiry = row.inventory_class==="direct_seller" && entitlement && entitlement.source_ref===row.source_ref &&
        Date.parse(entitlement.paid_through||"")>Date.now() ? entitlement.paid_through||undefined : undefined;
      return normalizeListing({
        ...listing,
        inventoryClass:
          row.inventory_class ?? resolveListingInventoryClass(listing),
        licenseStatus: details?.license_status ?? undefined,
        preferredTiming: details?.preferred_timing ?? undefined,
        publishedAt: details?.approved_at ?? undefined,
        featuredUntil: monthlyExpiry || activeFeaturedUntil(details),
      });
    });
    const mergedListings = dedupeListings([
      ...databaseListings,
      ...approvedListings,
    ]);

    return standaloneQuotaListings(mergedListings);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function upsertMarketplaceListings(
  input: ListingWithInventoryClass[],
) {
  await upsertRows(dedupeListings(input));
}
