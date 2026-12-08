import type { Listing } from "@/data/listings";

export const santaRosaFeaturedRef = "FLLM-482913";

const publicDetails: Record<string, { series: string }> = {
  [santaRosaFeaturedRef]: { series: "4COP/3PS" },
};

export function publicQuotaDetails(listing: Listing) {
  return publicDetails[listing.sourceRef ?? ""];
}

export function publicQuotaType(listing: Listing) {
  const details = publicQuotaDetails(listing);
  return details ? `${details.series} Quota` : listing.type;
}
