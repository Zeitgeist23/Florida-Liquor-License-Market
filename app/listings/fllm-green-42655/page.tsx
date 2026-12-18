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
  "title": {
    "absolute": "Pinellas County Restaurant & Bar Assets | 4COP SFS Licensing | Broker Preview"
  },
  "description": "Broker approval preview for Green & Co. listing #42655, a $350,000 restaurant and bar asset sale in St. Petersburg.",
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-green-42655",
    "languages": {
      "en-US": "https://www.floridaliquorlicensemarket.com/listings/fllm-green-42655",
      "es-US": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-green-42655",
      "x-default": "https://www.floridaliquorlicensemarket.com/listings/fllm-green-42655"
    }
  },
  "robots": {
    "index": false,
    "follow": false
  },
  "openGraph": {
    "type": "website",
    "url": "https://www.floridaliquorlicensemarket.com/listings/fllm-green-42655",
    "title": "Pinellas County Restaurant & Bar Assets | 4COP SFS Licensing | Broker Preview",
    "description": "Broker approval preview for Green & Co. listing #42655, a $350,000 restaurant and bar asset sale in St. Petersburg.",
    "siteName": "Florida Liquor License Market",
    "images": [
      {
        "url": "https://www.floridaliquorlicensemarket.com/api/green-42655-photo",
        "alt": "Richard Green — Green & Co. Business Brokers"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "images": [
      "https://www.floridaliquorlicensemarket.com/api/green-42655-photo"
    ],
    "title": "Pinellas County Restaurant & Bar Assets | 4COP SFS Licensing | Broker Preview",
    "description": "Broker approval preview for Green & Co. listing #42655, a $350,000 restaurant and bar asset sale in St. Petersburg."
  }
};

const config = defineOfficial4CopSfsBusinessListing({
  "listingReference": "FLLM-GREEN-42655",
  "canonicalPath": "/listings/fllm-green-42655",
  "locale": "en",
  "languageAlternates": {
    "en": "/listings/fllm-green-42655",
    "es": "/es/listings/fllm-green-42655"
  },
  "approvalPreview": true,
  "showPreviewFinancingCalculator": true,
  "county": "Pinellas County",
  "countyHref": "/counties/pinellas",
  "countyValueHref": "/counties/pinellas/liquor-license-value",
  "countyCities": "St. Petersburg · Clearwater · Largo · Pinellas Park",
  "countyPopulation": "948,563",
  "annualLicenseFee": "$1,820",
  "askingPrice": "Not separately valued",
  "askingPriceNumber": 0,
  "packagePrice": "$350,000",
  "packagePriceNumber": 350000,
  "packagePricePhrase": "restaurant and bar assets is",
  "previewLicenseNote": "Assets only · Buyer needs Division approval",
  "businessLabel": "Restaurant & Bar Assets",
  "businessLabelLinkUrl": "https://greenandco.biz/friendly-restaurant-and-bar/",
  "heroSummary": "St. Petersburg asset sale with a fully equipped kitchen, cocktail bar and adjoining pub in a renovated historic building.",
  "broker": {
    "name": "Richard Green",
    "brokerage": "Green & Co. Business Brokers",
    "phone": "(800) 648-2620",
    "email": "info@greenandco.biz",
    "website": "https://greenandco.biz/richard-green-business-broker/",
    "listingUrl": "https://greenandco.biz/friendly-restaurant-and-bar/",
    "photo": "https://www.floridaliquorlicensemarket.com/api/green-42655-photo",
    "credential": "Founder and business broker"
  },
  "additionalSellerIntro": "The current restaurant prepares brunch from scratch and serves craft cocktails. An adjoining pub gives the space a second service area. Green & Co. is offering the assets only under listing #42655.",
  "packageIncludes": "The sale covers the restaurant and bar build-out, furniture, fixtures and equipment. Confirm inventory and lease terms with Green & Co. The broker identifies the current license as 4COP SFS, specific to the approved premises. Buying the assets alone does not authorize alcohol sales. A bona fide buyer of the restaurant business at this location may apply to transfer ownership of the existing license using ABT-6002. If a transfer is unavailable, the buyer would need to apply for a new license using ABT-6001 to sell alcohol under this classification. Both routes require Division approval and a qualifying restaurant operation.",
  "businessMetrics": [
    {
      "label": "Business Asking Price",
      "value": "$350,000",
      "description": "Asking price for the assets only. Request an itemized schedule before making an offer."
    },
    {
      "label": "Gross Revenue",
      "value": "Over $1 million",
      "description": "Annual sales of the current operation. These figures do not establish profit or future sales."
    },
    {
      "label": "Premises",
      "value": "Approx. 4,000 sq ft",
      "description": "Total premises area. Confirm the qualifying service area separately."
    },
    {
      "label": "Equipment",
      "value": "$200,000",
      "description": "Estimated equipment value. Verify condition, ownership and any liens."
    },
    {
      "label": "Leasehold Improvements",
      "value": "$350,000",
      "description": "Estimated improvements to leased premises. Real estate is outside the asset offering."
    },
    {
      "label": "Inventory",
      "value": "$25,000",
      "description": "Estimate at listing. Confirm what conveys and how the closing count affects price."
    },
    {
      "label": "Employees",
      "value": "8 full-time · 8 part-time",
      "description": "Current staffing. Verify retention arrangements with the broker."
    },
    {
      "label": "Seller Support",
      "value": "14 days",
      "description": "The seller offers familiarization at no additional charge."
    }
  ],
  "opportunitiesHeading": "Offering Highlights",
  "opportunities": [
    "Start with an equipped commercial kitchen and furnished dining areas.",
    "Use the adjoining pub for a distinct beverage and dining experience.",
    "Review the existing brunch concept or explore a new menu within the approved use.",
    "Confirm lease assignment and licensing requirements before committing to a new concept."
  ],
  "transitionText": "The seller offers 14 days of familiarization at no additional cost. Confirm the schedule in the purchase agreement.",
  "confidentialityText": "contact Green & Co. for the exact address, lease, financial records, asset list and licensing documents.",
  "countyContext": "St. Petersburg sits on Tampa Bay in southern Pinellas County. Buyers can compare the restaurant’s brunch traffic with evening service at the adjoining pub when reviewing sales by day and time."
});

export default function Green42655Preview() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
