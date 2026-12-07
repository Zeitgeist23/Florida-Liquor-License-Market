import type { Listing } from "@/data/listings";

const publicDetails: Record<string, { series: string; number: string }> = {
  "FLLM-6701107": { series: "4COP/3PS", number: "BEV6701107" },
};

export function publicQuotaDetails(listing: Listing) {
  return publicDetails[listing.sourceRef ?? ""];
}

export function publicQuotaType(listing: Listing) {
  const details = publicQuotaDetails(listing);
  return details ? `${details.series} Quota` : listing.type;
}
