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
  "title": "The Red Door Restaurant & Kairos Events | $75,000 Partner Opportunity | Owner Preview",
  "description": "Direct-owner partnership opportunity seeking at least $75,000 in liquid cash investment capital at The Red Door, a chef-driven restaurant and cocktail bar, and Kairos Events & Catering in downtown Gainesville.",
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
  "businessLabel": "The Red Door Restaurant & Kairos Events — Partner Sought",
  "heroSummary": "The principal seeks one remaining silent investor or active operating partner with at least $75,000 in liquid cash investment capital. The Red Door is a chef-driven restaurant and late-night cocktail bar in downtown Gainesville. Kairos Events & Catering is a wedding, private celebration and corporate event venue offering catering and event planning services. The owner reports a 4COP SFS / SRX full-liquor license.",
  "broker": {
    "name": "Owner / Principal",
    "brokerage": "The Red Door Restaurant & Kairos Events",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://thedooris.red/",
    "credential": "Direct owner contact"
  },
  "additionalSellerIntro": "The Red Door pairs creative, chef-led cuisine with a contemporary dining room and a late-night cocktail bar. Kairos Events & Catering offers flexible spaces for receptions, large celebrations and intimate gatherings, together with catering and event coordination. The principal seeks a partner with at least $75,000 in liquid cash investment capital. A silent investor can discuss a passive role; an operating partner can discuss hands-on management. Participation terms and responsibilities are to be agreed directly with the principal.",
  "packageIncludes": "The scope of participation, ownership rights, obligations and partnership terms are to be discussed directly with the principal.",
  "businessMetrics": [
    {
      "label": "Reported Gross Revenue",
      "value": "$400,000",
      "description": "Reported gross revenue; the reporting period and current financial figures are subject to confirmation directly with the principal."
    },
    {
      "label": "Cash Flow (SDE)",
      "value": "Inquire with owner"
    },
    {
      "label": "Minimum Liquid Cash Investment Capital",
      "value": "$75,000",
      "description": "At least $75,000 in liquid cash investment capital is sought from either a silent investor or an active operating partner."
    },
    {
      "label": "Partner Options",
      "value": "Silent investor or operating partner"
    },
    {
      "label": "Restaurant Concept",
      "value": "Chef-driven dining & late-night cocktail bar"
    },
    {
      "label": "Event Venue",
      "value": "Weddings, private parties & corporate events"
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
    "At least $75,000 in liquid cash investment capital sought for one remaining silent investor or active operating partner opportunity.",
    "Reported gross revenue: $400,000. The reporting period and current financial figures are subject to confirmation directly with the principal.",
    "Silent investor: discuss a passive participation arrangement directly with the principal.",
    "Active operating partner: discuss hands-on restaurant management and event operations directly with the principal.",
    "Partnership structure, responsibilities and financial information are available for discussion directly with the owner."
  ],
  "transitionText": "Operating responsibilities, decision rights and support are subject to agreement directly with the principal.",
  "confidentialityText": "At least $75,000 in liquid cash investment capital is required. Participation terms, financial documentation, license status and availability are subject to confirmation directly with the principal. FLLM provides advertising only and does not arrange investments, receive funds or act as an intermediary. No return or ownership percentage is represented.",
  "countyContext": "Alachua County includes Gainesville, the University of Florida, healthcare institutions, residential communities, and a downtown market supporting restaurants and event venues.",
  "partnerCapital": "$75,000",
  "partnerVenueWebsite": "https://eventsbykairos.com/"
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
