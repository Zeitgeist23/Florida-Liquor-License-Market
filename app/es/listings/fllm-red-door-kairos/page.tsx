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
import "@/app/listings/[slug]/listing-detail.css";
import "@/app/listings/third-party-business-listing-standard.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  "title": "The Red Door Restaurant & Kairos Events | Socio desde $75,000 | Vista previa",
  "description": "Oportunidad de asociación con el propietario de The Red Door, restaurante y bar de cócteles, y Kairos Events & Catering en Gainesville. Capital de inversión líquido mínimo requerido: $75,000.",
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-red-door-kairos",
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
  "packagePrice": "No corresponde",
  "packagePriceNumber": 0,
  "sellerDirect": true,
  "approvalPreview": true,
  "directSfsSellerPreview": true,
  "showPreviewFinancingCalculator": false,
  "canonicalPath": "/es/listings/fllm-red-door-kairos",
  "locale": "es",
  "askingPrice": "Sin valor separado",
  "businessLabel": "The Red Door Restaurant & Kairos Events — Se busca socio",
  "heroSummary": "El propietario busca un último socio, inversor pasivo o socio operador activo, con al menos $75,000 en capital de inversión líquido en efectivo. The Red Door es un restaurante de cocina creativa dirigida por chefs y bar de cócteles nocturno en el centro de Gainesville. Kairos Events & Catering es un espacio para bodas, celebraciones privadas y eventos corporativos, con servicios de catering y planificación de eventos. Licencia 4COP SFS / SRX indicada por el propietario.",
  "broker": {
    "name": "Propietario",
    "brokerage": "The Red Door Restaurant & Kairos Events",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://thedooris.red/",
    "credential": "Contacto directo del propietario"
  },
  "additionalSellerIntro": "The Red Door combina una cocina creativa, un ambiente de restaurante contemporáneo y un bar nocturno de cócteles. Kairos Events & Catering ofrece espacios para recepciones, grandes celebraciones y reuniones privadas, además de catering y coordinación de eventos. El propietario busca un socio que aporte al menos $75,000 en capital de inversión líquido en efectivo; las funciones de gestión diaria, participación y condiciones se acordarán directamente con el propietario.",
  "packageIncludes": "El alcance de la participación, derechos, obligaciones y condiciones de la asociación se tratará directamente con el propietario.",
  "businessMetrics": [
    {
      "label": "Ingresos brutos reportados",
      "value": "$400,000",
      "description": "Ingresos brutos reportados; el período y las cifras financieras actuales deben confirmarse directamente con el propietario."
    },
    {
      "label": "Flujo de caja (SDE)",
      "value": "Consultar al propietario"
    },
    {
      "label": "Capital de inversión líquido mínimo",
      "value": "$75,000",
      "description": "Se buscan al menos $75,000 en capital de inversión líquido en efectivo, de un inversor pasivo o socio operador activo."
    },
    {
      "label": "Modalidades de asociación",
      "value": "Inversor pasivo o socio operador"
    },
    {
      "label": "Concepto del restaurante",
      "value": "Cocina creativa y bar de cócteles"
    },
    {
      "label": "Tipo de espacio para eventos",
      "value": "Bodas, celebraciones privadas y eventos corporativos"
    },
    {
      "label": "Oportunidades disponibles",
      "value": "Una",
      "description": "Según el propietario."
    },
    {
      "label": "Clasificación de la licencia",
      "value": "4COP SFS / SRX",
      "href": "/license-types/4cop-sfs-restaurant",
      "description": "Clasificación indicada por el propietario; su estado está pendiente de confirmación."
    }
  ],
  "opportunitiesHeading": "Aspectos destacados de la oportunidad de asociación",
  "opportunities": [
    "Se buscan al menos $75,000 en capital de inversión líquido en efectivo para la única oportunidad restante, como inversor pasivo o socio operador activo.",
    "Ingresos brutos reportados: $400,000. El período y las cifras financieras actuales deben confirmarse directamente con el propietario.",
    "Inversor pasivo: tratar directamente con el propietario una posible participación sin gestión diaria.",
    "Socio operador activo: tratar directamente con el propietario las responsabilidades de gestión del restaurante y eventos.",
    "La estructura de participación, las condiciones y los documentos financieros se tratarán directamente con el propietario."
  ],
  "transitionText": "Las responsabilidades operativas, los derechos de decisión y el apoyo se acordarán directamente con el propietario.",
  "confidentialityText": "Se requiere un mínimo de $75,000 en capital de inversión líquido en efectivo. Las condiciones de participación, documentación financiera, licencias y disponibilidad deben confirmarse con el propietario. FLLM ofrece únicamente publicidad y no organiza inversiones, recibe fondos ni actúa como intermediario. No se prometen rendimientos ni porcentajes de participación.",
  "countyContext": "El condado de Alachua incluye Gainesville, la Universidad de Florida, centros de salud, comunidades residenciales y un mercado céntrico para restaurantes y salones de eventos.",
  "partnerCapital": "$75,000",
  "partnerVenueWebsite": "https://eventsbykairos.com/"
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
