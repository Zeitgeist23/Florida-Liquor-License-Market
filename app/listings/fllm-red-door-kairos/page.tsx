import type { Metadata } from "next";

import FeaturedThirdPartyBusinessListingPage from "@/components/FeaturedThirdPartyBusinessListingPage";
import {
  defineOfficial4CopSfsBusinessListing,
} from "@/lib/listings/official4CopSfsBusinessListing";

import "@/app/listings/listings-premium.css";
import "@/app/listings/listings-header-position.css";
import "@/app/listings/listings-map-size.css";
import "@/app/listings/listings-county-links.css";
import "@/app/listings/listings-navy-refresh.css";
import "@/app/listings/listings-card-gold-borders.css";
import "@/app/listings/listings-title-highlight.css";
import "@/app/listings/listings-regression-fix.css";
import "@/app/listings/listings-filter-depth.css";
import "@/app/listings/listings-logo-3pct-lock.css";
import "@/app/listings/listings-conversion-cards.css";
import "@/app/listings/listings-card-overlap-fix.css";
import "@/app/listings/listings-masthead-darker.css";
import "@/app/listings/listings-mobile-header-fix.css";
import "@/app/listings/listings-focused-card.css";
import "../[slug]/listing-detail.css";
import "../third-party-business-listing-standard.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  "title": "Alachua County Restaurant & Event Venue + 4COP SFS / SRX | Broker Preview",
  "description": "Owner approval preview for the Gainesville restaurant and event venue business offering with a 4COP SFS / SRX full-liquor license.",
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-red-door-kairos",
    "languages": {
      "en-US": "https://www.floridaliquorlicensemarket.com/listings/fllm-red-door-kairos",
      "es-US": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-red-door-kairos",
      "x-default": "https://www.floridaliquorlicensemarket.com/listings/fllm-red-door-kairos"
    }
  },
  "robots": {
    "index": false,
    "follow": false
  }
};

const config = defineOfficial4CopSfsBusinessListing({
  "listingReference": "FLLM-RED-DOOR-KAIROS",
  "languageAlternates": {
    "en": "/listings/fllm-red-door-kairos",
    "es": "/es/listings/fllm-red-door-kairos"
  },
  "county": "Alachua County",
  "countyHref": "/counties/alachua",
  "countyValueHref": "/counties/alachua/liquor-license-value",
  "countyCities": "Gainesville · Alachua · Newberry · High Springs",
  "countyPopulation": "290,028",
  "countyPopulationEstimateYear": "2025",
  "annualLicenseFee": "$1,820",
  "askingPriceNumber": 0,
  "packagePrice": "$175,000",
  "packagePriceNumber": 175000,
  "sellerDirect": true,
  "approvalPreview": true,
  "directSfsSellerPreview": true,
  "showPreviewFinancingCalculator": true,
  "businessLabelLinkUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
  "canonicalPath": "/listings/fllm-red-door-kairos",
  "locale": "en",
  "askingPrice": "Not separately valued",
  "businessLabel": "The Red Door & Kairos — restaurant and event venue",
  "heroSummary": "Gainesville restaurant and event venue offered for purchase or an active operating partnership. The $175,000 advertised ask is for the business; the owner seeks an operating partner with at least $75,000 available. The premises are associated with a 4COP SFS / SRX full-liquor license.",
  "broker": {
    "name": "Jefferey Morton",
    "brokerage": "The Red Door & Kairos",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
    "credential": "Direct seller contact · public listing name"
  },
  "additionalSellerIntro": "A recently opened dining concept next to an established downtown Gainesville event venue. The venue opened in January 2025; the restaurant opened in August 2026. An experienced operator can discuss an active management partnership or a business purchase directly with the seller.",
  "packageIncludes": "The advertised package includes furniture, fixtures, equipment and inventory; it occupies leased premises with a separate restaurant kitchen and dedicated event facilities. Exact transaction assets, lease rights, and the scope of any purchase or operating partnership require seller confirmation.",
  "businessMetrics": [
    {
      "label": "Gross Revenue",
      "value": "$400,000",
      "description": "Advertised amount; the period and allocation between the restaurant and venue are not specified. Request current financial statements; not a forecast."
    },
    {
      "label": "Cash Flow (SDE)",
      "value": "Not disclosed"
    },
    {
      "label": "Business Asking Price",
      "value": "$175,000",
      "description": "Advertised business purchase ask, not an independent license value."
    },
    {
      "label": "Operating Partner Capital",
      "value": "$75,000 minimum",
      "description": "Capital available for an active operating partner; terms and role to be discussed with seller."
    },
    {
      "label": "License Classification",
      "value": "4COP SFS / SRX",
      "href": "/license-types/4cop-sfs-restaurant",
      "description": "Owner-supplied classification; independent DBPR license status and eligibility remain to be checked."
    },
    {
      "label": "Premises",
      "value": "15,000 SF leased",
      "description": "Advertised building area; exact premises included in the purchase or partnership require confirmation."
    },
    {
      "label": "Monthly Rent",
      "value": "$16,300",
      "description": "Advertised monthly rent; lease allocation and additional charges require confirmation."
    },
    {
      "label": "Lease Expiration",
      "value": "March 3, 2032"
    },
    {
      "label": "Furniture, Fixtures & Equipment",
      "value": "$300,000",
      "description": "Advertised value, stated as included; not independently appraised and not additive to the asking price."
    },
    {
      "label": "Inventory",
      "value": "$20,000",
      "description": "Advertised amount, stated as included in the asking price; confirm quantity, valuation and transaction scope."
    },
    {
      "label": "Employees",
      "value": "3 full-time · 2 contractors",
      "description": "Advertised staffing; verify current employment and contractor arrangements."
    },
    {
      "label": "Established",
      "value": "2024",
      "description": "Date shown in the business advertisement; event venue opened January 2025 and restaurant August 2026."
    }
  ],
  "opportunitiesHeading": "Offering Highlights",
  "opportunities": [
    "Lead day-to-day operations of a dining concept adjacent to an event venue, or discuss purchasing the business.",
    "Use the separate kitchen and event facilities to support dining, weddings, private events and beverage service, subject to applicable licensing.",
    "Consider the advertised included inventory and equipment, subject to due diligence and confirmation of the assets included.",
    "Discuss operational responsibilities, lease terms and any seller financing directly with the owner; no financing approval or terms are guaranteed."
  ],
  "transitionText": "Support and training depend on the transaction structure and are to be agreed directly with the seller.",
  "confidentialityText": "Financial records, lease terms, the precise scope of the business offering, and license documentation should be reviewed directly with the seller. No independent valuation or verification of the financial figures or license status is represented.",
  "sourceDisclosure": "Source: BizBuySell ad #2389408, reviewed December 30, 2026; figures shown are advertised amounts. License classification supplied by the owner-review notes. The seller's contact email is a public restaurant contact, subject to confirmation before publication.",
  "countyContext": "Alachua County includes Gainesville, the University of Florida, healthcare institutions, residential communities, and a downtown market supporting restaurants and event venues."
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
