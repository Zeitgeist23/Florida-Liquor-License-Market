export type ListingPaymentDetails = {
  tier: "standard" | "featured";
  tierLabel: "Standard Listing" | "Featured Listing";
  amount: 14.95 | 24.95;
  amountLabel: "$14.95" | "$24.95";
};

export function listingPaymentDetails(
  message: string | null | undefined,
): ListingPaymentDetails {
  // Preserve historical amounts; new seller submissions record their exact fee.
  if (message?.includes("Listing option: Featured")) {
    return {
      tier: "featured",
      tierLabel: "Featured Listing",
      amount: 24.95,
      amountLabel: "$24.95",
    };
  }

  const isNewSellerPrice = /^Listing option: Standard Self-Directed Listing — \$24\.95\s*$/m.test(message || "");
  return {
    tier: "standard",
    tierLabel: "Standard Listing",
    amount: isNewSellerPrice ? 24.95 : 14.95,
    amountLabel: isNewSellerPrice ? "$24.95" : "$14.95",
  };
}
