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
  "title": "$75,000 Investor or Operating Partner Opportunity | The Red Door & Kairos | Seller Preview",
  "description": "Seller review preview: Jeffrey Morton seeks one silent investor or active operating partner with at least $75,000 in liquid capital for a Gainesville restaurant and event venue with owner-reported 4COP SFS / SRX licensing.",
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
  "showPreviewFinancingCalculator": false,
  "businessLabelLinkUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
  "canonicalPath": "/listings/fllm-red-door-kairos",
  "locale": "en",
  "askingPrice": "Not separately valued",
  "businessLabel": "The Red Door & Kairos — Investor or Operating Partner Sought",
  "heroSummary": "Jeffrey Morton is seeking one remaining partner with at least $75,000 in liquid capital for The Red Door & Kairos, a recently opened restaurant alongside a downtown Gainesville event venue. Consider either a silent investor role or an active operating partnership. The separate $175,000 business-sale asking price appears in the original advertisement; it is not the required partner contribution. Owner-reported 4COP SFS / SRX license.",
  "broker": {
    "name": "Jeffrey Morton",
    "brokerage": "The Red Door & Kairos",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
    "credential": "Direct seller contact · public listing name"
  },
  "additionalSellerIntro": "Jeffrey Morton reports one partner opportunity remaining. A silent investor may discuss a passive role with the owner, or an experienced operator may discuss active participation in day-to-day management. The downtown Gainesville event venue opened in January 2025 and the restaurant in August 2026. The precise ownership interest, responsibilities, investment structure and terms have not been finalized for this preview.",
  "packageIncludes": "The original advertised business-sale package includes furniture, fixtures, equipment and inventory in leased premises with a separate restaurant kitchen and dedicated event facilities. Any partner's interest in these assets, lease rights, obligations and transaction scope must be confirmed directly with Jeffrey Morton.",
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
      "label": "Minimum Partner Capital",
      "value": "$75,000",
      "description": "Liquid capital for either a silent investor or an active operating partner; terms to be confirmed."
    },
    {
      "label": "Partner Options",
      "value": "Silent investor or operating partner",
      "description": "One remaining opportunity, as reported by the owner."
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
  "opportunitiesHeading": "Partner Opportunity Highlights",
  "opportunities": [
    "One remaining partner opportunity, as reported by the owner; minimum $75,000 in liquid capital.",
    "Silent investor: discuss a passive participation arrangement directly with Jeffrey Morton; no return, distribution, equity percentage or repayment terms are stated.",
    "Active operating partner: discuss hands-on restaurant management and event operations, responsibilities and ownership terms directly with the owner.",
    "Recently opened restaurant alongside an established event venue with separate kitchen and event facilities; review actual financial records, lease obligations and licensing before making any decision."
  ],
  "transitionText": "Operating responsibilities, decision rights, support and training are subject to agreement with Jeffrey Morton.",
  "confidentialityText": "The $75,000 is the owner-reported minimum partner capital, not a purchase price, loan, guaranteed return or confirmed ownership percentage. Financial records, obligations, proposed partnership documents, lease and license status require independent review. FLLM provides advertising only and does not arrange investments, accept funds, or act as a transaction intermediary. All inquiries go directly to the owner.",
  "sourceDisclosure": "Source: BizBuySell ad #2389408, reviewed December 30, 2026, for the original business-sale details and advertised figures. Partner options, minimum capital, one remaining opportunity and license classification are owner-reported through the conversation with James Wigg. Terms and availability remain subject to the owner's approval; contact email is a public restaurant address, subject to confirmation before publication.",
  "countyContext": "Alachua County includes Gainesville, the University of Florida, healthcare institutions, residential communities, and a downtown market supporting restaurants and event venues.",
  "packagePricePhrase": "business-sale price as",
  "partnerCapital": "$75,000"
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
