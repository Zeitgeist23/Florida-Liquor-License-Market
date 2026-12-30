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
  "description": "The owner of The Red Door & Kairos seeks a silent investor or active operating partner with at least $75,000 in liquid capital in Gainesville.",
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
  "packagePrice": "Not applicable",
  "packagePriceNumber": 0,
  "sellerDirect": true,
  "approvalPreview": true,
  "directSfsSellerPreview": true,
  "showPreviewFinancingCalculator": false,
  "canonicalPath": "/listings/fllm-red-door-kairos",
  "locale": "en",
  "askingPrice": "Not separately valued",
  "businessLabel": "The Red Door & Kairos — Investor or Operating Partner Sought",
  "heroSummary": "The owner of The Red Door & Kairos, a recently opened restaurant alongside a downtown Gainesville event venue, is seeking one remaining partner with a minimum of $75,000 in liquid capital. The opportunity is open to either a silent investor or an active operating partner. The owner reports a 4COP SFS / SRX full-liquor license.",
  "broker": {
    "name": "Owner / Principal",
    "brokerage": "The Red Door & Kairos",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://thedooris.red/",
    "credential": "Direct owner contact"
  },
  "additionalSellerIntro": "The principal is seeking a partner who can bring capital to the restaurant and event venue. A silent investor can discuss a passive role, while an operating partner can discuss hands-on management and event operations. Ownership structure, responsibilities and terms are to be agreed directly with the principal.",
  "packageIncludes": "The scope of participation, ownership rights, obligations and partnership terms are to be discussed directly with the principal.",
  "businessMetrics": [
    {
      "label": "Gross Revenue",
      "value": "Inquire with owner"
    },
    {
      "label": "Cash Flow (SDE)",
      "value": "Inquire with owner"
    },
    {
      "label": "Minimum Partner Capital",
      "value": "$75,000",
      "description": "Minimum liquid capital for either a silent investor or an active operating partner."
    },
    {
      "label": "Partner Options",
      "value": "Silent investor or operating partner"
    },
    {
      "label": "Partner Openings",
      "value": "One",
      "description": "As reported by the owner."
    },
    {
      "label": "License Classification",
      "value": "4COP SFS / SRX",
      "href": "/license-types/4cop-sfs-restaurant",
      "description": "Owner-reported classification; status remains subject to confirmation."
    }
  ],
  "opportunitiesHeading": "Partner Opportunity Highlights",
  "opportunities": [
    "One remaining partner opportunity, as reported by the owner, with a minimum of $75,000 in liquid capital.",
    "Silent investor: discuss a passive participation arrangement directly with the principal.",
    "Active operating partner: discuss hands-on restaurant management and event operations directly with the principal.",
    "Partnership structure, responsibilities and financial information are available for discussion directly with the owner."
  ],
  "transitionText": "Operating responsibilities, decision rights and support are subject to agreement directly with the principal.",
  "confidentialityText": "Minimum partner capital is $75,000. Participation terms, financial documentation, license status and availability are subject to confirmation directly with the principal. FLLM provides advertising only and does not arrange investments, receive funds or act as an intermediary. No return or ownership percentage is represented.",
  "countyContext": "Alachua County includes Gainesville, the University of Florida, healthcare institutions, residential communities, and a downtown market supporting restaurants and event venues.",
  "partnerCapital": "$75,000"
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
