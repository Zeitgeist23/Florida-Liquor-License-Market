import type { Listing } from "@/data/listings";

export const palmBeachFeaturedLicenseRef = "FLLM-291272";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function palmBeachFinancingCopy(listing: Listing, financingLabel?: string) {
  if (listing.sourceRef !== palmBeachFeaturedLicenseRef || listing.price === null) return null;
  const range = financingLabel?.match(/^(\d{1,3})% to (\d{1,3})% Seller Financing$/);
  if (!range) return null;
  const low = Number(range[1]);
  const high = Number(range[2]);
  if (low <= 0 || high < low || high > 100) return null;

  const asking = dollars.format(listing.price);
  const minimum = dollars.format(listing.price * low / 100);
  const maximum = dollars.format(listing.price * high / 100);
  return {
    title: "Palm Beach County 4COP Liquor License for Sale | Seller Financing",
    description: `Palm Beach County, Florida 4COP quota liquor license for sale at ${asking}. The seller offers financing for ${low}% to ${high}% of the purchase price.`,
    summary: `This standalone Palm Beach County 4COP quota liquor license is offered at ${asking}. At the asking price, the seller offers to finance ${minimum} to ${maximum}.`,
    linkText: `Palm Beach County 4COP liquor license for sale — ${asking} with seller financing`,
  };
}
