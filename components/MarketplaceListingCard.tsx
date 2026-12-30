import Link from "next/link";
import type { Ref } from "react";

import { countySlug } from "@/data/florida-counties";
import type { Listing } from "@/data/listings";
import { publicQuotaType, santaRosaFeaturedRef } from "@/lib/public-quota-details";
import { canonicalFloridaCountyName } from "@/lib/county-normalization";
import {
  countyListingDescription,
  sellerReportedStatusLabel,
} from "@/lib/county-listing-descriptions";
import { sellerFinancingLabel, type ListingWithInventoryClass } from "@/lib/listing-inventory-class";
import { listingPageHref } from "@/lib/listing-page-urls";
import SellerFinancingBadge from "./SellerFinancingBadge";

function compactCardDescription(description: string) {
  const clean = description.trim();
  const maxCharacters = 122;
  if (clean.length <= maxCharacters) return clean;

  const tentative = clean.slice(0, maxCharacters + 1);
  const lastSpace = tentative.lastIndexOf(" ");
  const cutoff = lastSpace >= 92 ? lastSpace : maxCharacters;
  const clipped = clean.slice(0, cutoff).replace(/[,:;.!?\s]+$/g, "");
  return `${clipped}…`;
}

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function featuredBrokerContact(note: string | undefined) {
  if (!note) return null;
  const match = note.match(
    /Independent broker listing represented by (.+?)\. (?:Buyer inquiry routing|License availability)/,
  );
  if (!match) return null;
  const [name, brokerage, , phone] = match[1]
    .split(" · ")
    .map((value) => value.trim());
  if (!name || !phone) return null;
  return { name, brokerage, phone };
}

function isSelfDirectedListing(listing: Listing) {
  return Boolean(
    listing.note?.startsWith(
      "Direct seller listing submitted to Florida Liquor License Market.",
    ) ||
      (listing.sourceName === "Florida Liquor License Market" &&
        listing.sourceRef?.startsWith("FLLM-PAID-")),
  );
}

export type MarketplaceListingCardProps = {
  listing: ListingWithInventoryClass;
  focused?: boolean;
  cardRef?: Ref<HTMLElement>;
  id?: string;
  className?: string;
  actionLabel?: string;
};

export default function MarketplaceListingCard({
  listing,
  focused = false,
  cardRef,
  id,
  className,
  actionLabel = "View License",
}: MarketplaceListingCardProps) {
  const county = canonicalFloridaCountyName(listing.county);
  const normalizedListing =
    county === listing.county ? listing : { ...listing, county };
  const available = Boolean(normalizedListing.sourceRef);
  const href = available ? listingPageHref(normalizedListing) : null;
  const dedicatedCountySalePages: Record<string, string> = {
    "Brevard County": "/brevard-county-liquor-license-for-sale",
    "Broward County": "/broward-county-liquor-license-for-sale",
  };
  const countyMarketHref =
    dedicatedCountySalePages[county] || `/counties/${countySlug(county)}`;
  const isAntezzaListing =
    normalizedListing.sourceRef?.trim().toUpperCase() === "FLLM-ANTEZZA";

  // Keep county-facing marketplace cards uniform. Listing-specific transaction
  // conditions belong on the detail page; Alessandro's card gets only a quiet
  // one-line condition note beneath the standard county description.
  const isFeaturedSantaRosa = normalizedListing.sourceRef === santaRosaFeaturedRef;
  const fullDescription = isFeaturedSantaRosa
    ? `License only · Asking ${normalizedListing.priceLabel}. Request details or submit an offer.`
    : countyListingDescription(county);
  const licenseStatus = sellerReportedStatusLabel(normalizedListing.licenseStatus);
  const brokerContact =
    normalizedListing.featuredUntil && !isAntezzaListing
      ? featuredBrokerContact(normalizedListing.note)
      : null;
  const brokerAssisted = available && normalizedListing.inventoryClass === "broker_assisted";
  const selfDirected =
    !normalizedListing.featuredUntil && isSelfDirectedListing(normalizedListing);
  const marketplaceStatus = normalizedListing.featuredUntil ? "Available"
    : selfDirected ? "Active listing" : "Advertised";
  const statusTitle = `Marketplace: ${marketplaceStatus}. Seller-reported license status: ${licenseStatus}. Availability subject to confirmation.`;

  return (
    <article
      className={classNames(
        "result-card",
        available ? "result-card-available" : "result-card-sold",
        (brokerAssisted || normalizedListing.featuredUntil) && "result-card-featured",
        selfDirected && "result-card-self-directed",
        focused && "result-card-focused",
        className,
      )}
      id={id}
      ref={cardRef}
      data-listing-reference={normalizedListing.sourceRef || undefined}
      data-listing-county={county}
      data-marketplace-listing-card="true"
    >
      {brokerAssisted || normalizedListing.featuredUntil ? (
        <span className="featured-listing-badge">Featured Listing</span>
      ) : selfDirected ? (
        <span className="self-directed-listing-badge">FLLM Self-Directed</span>
      ) : null}
      <span className="result-type-badge">{publicQuotaType(normalizedListing)}</span>
      <div className="result-photo">
        <img
          className="florida-county-map"
          src={`/api/county-map?county=${encodeURIComponent(county)}&transparent=1`}
          alt={`Florida map with ${county} highlighted in gold`}
          width={560}
          height={300}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="result-body">
        <p className="result-county-row">
          <span className="result-pin" aria-hidden="true">
            ●
          </span>
          <Link
            className="result-county-link"
            href={countyMarketHref}
          >
            {county}
          </Link>
        </p>
        <h2>
          {href ? (
            <Link
              href={href}
              aria-label={`View ${publicQuotaType(normalizedListing)} listing in ${county}`}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              {normalizedListing.priceLabel}
            </Link>
          ) : (
            normalizedListing.priceLabel
          )}
        </h2>
        <div className="result-facts">
          {available ? (
            <span className="availability-pill" title={statusTitle}>
              <span className="availability-dot" aria-hidden="true" />
              {marketplaceStatus}
            </span>
          ) : (
            <span className="sold-status-inline">Sold</span>
          )}
        </div>
        <div className="result-description">
          <p title={fullDescription}>
            {compactCardDescription(fullDescription)}
          </p>
          {isAntezzaListing ? (
            <span
              aria-label="Business purchase required"
              style={{
                display: "block",
                marginTop: 10,
                color: "#e8a619",
                fontSize: 10,
                fontWeight: 400,
                letterSpacing: ".035em",
                textTransform: "uppercase",
              }}
            >
              Business purchase required
            </span>
          ) : null}
        </div>
        {brokerContact ? (
          <address className="featured-broker-contact">
            <span>Listing Broker</span>
            <strong>{brokerContact.name}</strong>
            {brokerContact.brokerage ? (
              <small>{brokerContact.brokerage}</small>
            ) : null}
            <a href={`tel:${brokerContact.phone.replace(/[^\d+]/g, "")}`}>
              {brokerContact.phone}
            </a>
          </address>
        ) : null}
        <div className="result-actions">
          {href ? (
            <a
              className="btn btn-gold result-view-button"
              href={href}
              style={{ position: "relative", boxSizing: "border-box" }}
            >
              {isFeaturedSantaRosa ? `View ${normalizedListing.priceLabel} license details` : actionLabel} <span aria-hidden="true">›</span>
              <span
                className="result-view-button-closing-edge"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: 1,
                  background: "#efaa10",
                  pointerEvents: "none",
                  zIndex: 3,
                }}
              />
            </a>
          ) : (
            <span className="sold-status">SOLD</span>
          )}
        </div>
      </div>
      <SellerFinancingBadge label={sellerFinancingLabel(normalizedListing)} placement="card" />
    </article>
  );
}
