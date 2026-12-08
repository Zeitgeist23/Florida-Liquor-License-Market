import { createHash } from "node:crypto";
import { santaRosaFeaturedRef } from "@/lib/public-quota-details";

// Recognize the retired reference without publishing the underlying license number.
export function isRetiredSantaRosaReference(reference: string) {
  return /^FLLM-\d{7}$/i.test(reference) &&
    createHash("sha256").update(reference.toUpperCase()).digest("hex") ===
      "53249c481d7bf4889cceea28e3dc4dc01e0f23d1e6698a975b9e381c4746b94f";
}

type ListingReferenceSource = {
  submissionRef: string;
  liveListingRef?: string | null;
};

export function isPrivateSubmissionReference(value: string | null | undefined) {
  return /^FLLM-PAID-/i.test(value?.trim() ?? "");
}

function stableNumericToken(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return String(100000 + ((hash >>> 0) % 900000));
}

export function publicListingReference(source: ListingReferenceSource) {
  const existing = source.liveListingRef?.trim().toUpperCase();
  if (existing && isRetiredSantaRosaReference(existing)) return santaRosaFeaturedRef;
  if (existing && !isPrivateSubmissionReference(existing)) return existing;

  return `FLLM-${stableNumericToken(source.submissionRef.trim().toUpperCase())}`;
}
