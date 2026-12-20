import {isPublished} from "@/lib/fishman-publication";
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
const preview: Metadata = {
  "title": "Boca Raton Japanese Restaurant + 2COP Beer & Wine License | Broker Preview",
  "description": "Broker approval preview for Hanna Fishman. Owner-operated sushi restaurant with 52 indoor seats, a dining patio and a fully equipped commercial kitchen. The $170,000 asking price includes equipment and inventory.",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
      "ja": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
      "zh-Hans": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh"
    }
  },
  "openGraph": {
    "title": "Boca Raton Japanese Restaurant + 2COP Beer & Wine License | Broker Preview",
    "description": "Broker approval preview for Hanna Fishman. Owner-operated sushi restaurant with 52 indoor seats, a dining patio and a fully equipped commercial kitchen. The $170,000 asking price includes equipment and inventory.",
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
    "es": "/es/listings/fllm-fishman",
    "ja": "/listings/fllm-fishman/ja",
    "zh": "/listings/fllm-fishman/zh"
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
  "heroSummary": "Owner-operated sushi restaurant with 52 indoor seats, a dining patio and a fully equipped commercial kitchen. The $170,000 asking price includes equipment and inventory.",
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
  "additionalSellerIntro": "A Japanese restaurant has operated at this Boca Raton shopping center location since 2006. The current owners took over in 2026. The six-person team serves sushi, sashimi and specialty rolls in the dining room and on the patio. Customers can also order takeout or delivery through Uber Eats and DoorDash.",
  "packageIncludes": "The $230,500 asset total comprises $193,000 in furniture, fixtures and equipment, $30,000 in leasehold improvements and $7,500 in inventory. These amounts are included in the asking price. They are listing estimates, not an independent appraisal. The sale excludes the real estate.",
  "businessMetrics": [
    {
      "label": "Down payment",
      "value": "$170,000",
      "description": "The full asking price is listed as the down payment. No seller financing is advertised."
    },
    {
      "label": "Total listed assets",
      "value": "$230,500",
      "description": "Includes the three asset categories shown below."
    },
    {
      "label": "FF&E included",
      "value": "$193,000",
      "description": "Furniture, fixtures and equipment are included in the sale."
    },
    {
      "label": "Leasehold improvements",
      "value": "$30,000",
      "description": "Confirm which permanent improvements transfer under the lease."
    },
    {
      "label": "Inventory included",
      "value": "$7,500",
      "description": "Verify the inventory count at closing."
    },
    {
      "label": "Monthly rent",
      "value": "$5,933.60",
      "description": "Total monthly occupancy payment."
    },
    {
      "label": "Lease expiration",
      "value": "Apr 30, 2031"
    },
    {
      "label": "Premises",
      "value": "1,492 sq ft"
    },
    {
      "label": "Indoor seats",
      "value": "52",
      "description": "Patio seating is additional."
    },
    {
      "label": "Team size",
      "value": "6 people",
      "description": "Includes working ownership. Ask Hanna about kitchen coverage after the sale."
    },
    {
      "label": "Japanese dining since",
      "value": "2006"
    },
    {
      "label": "Current ownership since",
      "value": "2026"
    },
    {
      "label": "Operating schedule",
      "value": "6 days/week"
    },
    {
      "label": "Training included",
      "value": "2 weeks"
    }
  ],
  "opportunitiesHeading": "Offering Highlights",
  "opportunities": [
    "The commercial kitchen already has a professional hood and grease trap, two major components of a restaurant buildout.",
    "Open from 11:30 a.m. to 9:30 p.m. Sunday through Tuesday and Thursday, and until 10 p.m. Friday and Saturday. Closed Wednesday.",
    "The lease runs through April 30, 2031. Review assignment and renewal terms with Hanna before making an offer.",
    "The owners are relocating. Ask Hanna about the owners’ kitchen duties and which shifts a buyer would need to cover."
  ],
  "transitionText": "The sellers will provide two weeks of training at no additional cost.",
  "confidentialityText": "Use the NDA link above to request confidential information. Arrange all visits through Hanna Fishman.",
  "sourceDisclosure": "BBF-1256-47526 · Verify the equipment schedule, inventory and ownership of permanent improvements before closing.",
  "countyContext": "Boca Raton sits at the southern end of Palm Beach County, between Delray Beach and the Broward County line. For this location, compare weekday lunch traffic with evening and weekend orders."
};

export async function generateMetadata():Promise<Metadata>{
  if(!await isPublished()) return preview;
  const title="Boca Raton Japanese Restaurant + 2COP Beer & Wine License | FLLM";
  return {...preview,title,description:config.heroSummary,robots:{index:true,follow:true},openGraph:{...preview.openGraph,title,description:config.heroSummary}};
}
export default async function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={{...config,approvalPreview:!(await isPublished())}} />;
}
