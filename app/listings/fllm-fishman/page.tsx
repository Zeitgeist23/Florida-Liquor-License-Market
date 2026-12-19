import type { Metadata } from "next";

import FeaturedThirdPartyBusinessListingPage from "@/components/FeaturedThirdPartyBusinessListingPage";
import type { FeaturedThirdPartyBusinessListingConfig } from "@/components/FeaturedThirdPartyBusinessListingPage";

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
  "title": "Boca Raton Japanese Restaurant + 2COP Beer & Wine License | Broker Preview",
  "description": "Broker approval preview for Hanna Fishman. Serve sushi, sashimi and specialty rolls in a Boca Raton restaurant with 52 indoor seats, a dining patio and an equipped commercial kitchen.",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman"
    }
  },
  "openGraph": {
    "title": "Boca Raton Japanese Restaurant + 2COP Beer & Wine License | Broker Preview",
    "description": "Broker approval preview for Hanna Fishman. Serve sushi, sashimi and specialty rolls in a Boca Raton restaurant with 52 indoor seats, a dining patio and an equipped commercial kitchen.",
    "url": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
    "images": [
      "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg"
    ]
  }
};

const config: FeaturedThirdPartyBusinessListingConfig = {
  "listingReference": "FLLM-FISHMAN",
  "canonicalPath": "/listings/fllm-fishman",
  "locale": "en",
  "languageAlternates": {
    "en": "/listings/fllm-fishman",
    "es": "/es/listings/fllm-fishman"
  },
  "county": "Palm Beach County",
  "countyHref": "/counties/palm-beach",
  "countyValueHref": "/counties/palm-beach/liquor-license-value",
  "countyCities": "West Palm Beach · Boca Raton · Delray Beach · Jupiter",
  "askingPrice": "Included",
  "askingPriceNumber": 0,
  "packagePrice": "$170,000",
  "packagePriceNumber": 170000,
  "licenseType": "2COP Beer & Wine",
  "licenseClass": "2cop",
  "approvalPreview": true,
  "brokerBeerWinePreview": true,
  "ndaHref": "/listings/fllm-fishman/nda",
  "showPreviewFinancingCalculator": true,
  "singleExternalLinks": true,
  "businessLabel": "Boca Raton Japanese Restaurant",
  "businessLabelLinkUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
  "heroSummary": "Serve sushi, sashimi and specialty rolls in a Boca Raton restaurant with 52 indoor seats, a dining patio and an equipped commercial kitchen.",
  "broker": {
    "name": "Hanna Fishman",
    "brokerage": "VR Business Brokers · Boca Raton",
    "phone": "(561) 528-1433",
    "email": "hanna@vrbocaraton.com",
    "website": "https://vrbocaraton.com/our-team/",
    "listingUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
    "photo": "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg",
    "credential": "Business Intermediary"
  },
  "additionalSellerIntro": "This Boca Raton shopping center has housed a Japanese restaurant for nearly two decades. The owner and a team of six serve guests indoors and on the patio, with delivery through Uber Eats and DoorDash.",
  "packageIncludes": "The asset sale includes the furniture, fixtures, equipment and inventory. The kitchen already has a commercial hood and grease trap. Ask Hanna for the equipment list and the lease assignment terms.",
  "businessMetrics": [
    {
      "label": "Indoor seats",
      "value": "52"
    },
    {
      "label": "Premises",
      "value": "1,492 sq ft"
    },
    {
      "label": "Monthly rent",
      "value": "$5,933.60"
    },
    {
      "label": "Lease expiration",
      "value": "Apr 30, 2031"
    },
    {
      "label": "Employees",
      "value": "6"
    },
    {
      "label": "Established",
      "value": "2006"
    },
    {
      "label": "Inventory included",
      "value": "$7,500"
    },
    {
      "label": "Leasehold improvements",
      "value": "$30,000"
    },
    {
      "label": "FF&E",
      "value": "Included"
    }
  ],
  "opportunitiesHeading": "Offering Highlights",
  "opportunities": [
    "Keep the current sushi menu or explore another concept, subject to lease terms, permits and any required alterations.",
    "Review dine-in and delivery sales separately to see how platform fees affect margins.",
    "The owner operates the restaurant and is selling due to relocation."
  ],
  "transitionText": "The seller offers two weeks of transition support at no additional cost.",
  "confidentialityText": "Contact Hanna Fishman to sign a confidentiality agreement before requesting the restaurant’s identity, financial records or a visit.",
  "sourceDisclosure": "Broker listing BBF-1256-47526. Confirm the assets, inventory count and lease terms before closing.",
  "countyContext": "Boca Raton sits at the southern end of Palm Beach County, between Delray Beach and the Broward County line. For this location, compare weekday lunch traffic with evening and weekend orders."
};

export default function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
