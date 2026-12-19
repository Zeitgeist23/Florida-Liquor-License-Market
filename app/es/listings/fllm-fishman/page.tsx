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
import "@/app/listings/[slug]/listing-detail.css";
import "@/app/listings/third-party-business-listing-standard.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  "title": "Restaurante japonés en Boca Ratón + Licencia 2COP de cerveza y vino | Vista previa para la corredora",
  "description": "Vista previa para aprobación de Hanna Fishman. Restaurante de sushi, sashimi y rollos especiales con 52 asientos interiores, terraza y cocina profesional equipada en Boca Ratón.",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman"
    }
  },
  "openGraph": {
    "title": "Restaurante japonés en Boca Ratón + Licencia 2COP de cerveza y vino | Vista previa para la corredora",
    "description": "Vista previa para aprobación de Hanna Fishman. Restaurante de sushi, sashimi y rollos especiales con 52 asientos interiores, terraza y cocina profesional equipada en Boca Ratón.",
    "url": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
    "images": [
      "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg"
    ]
  }
};

const config: FeaturedThirdPartyBusinessListingConfig = {
  "listingReference": "FLLM-FISHMAN",
  "canonicalPath": "/es/listings/fllm-fishman",
  "locale": "es",
  "languageAlternates": {
    "en": "/listings/fllm-fishman",
    "es": "/es/listings/fllm-fishman"
  },
  "county": "Palm Beach County",
  "countyHref": "/counties/palm-beach",
  "countyValueHref": "/counties/palm-beach/liquor-license-value",
  "countyCities": "West Palm Beach · Boca Raton · Delray Beach · Jupiter",
  "askingPrice": "Incluida",
  "askingPriceNumber": 0,
  "packagePrice": "$170,000",
  "packagePriceNumber": 170000,
  "licenseType": "2COP Beer & Wine",
  "licenseClass": "2cop",
  "approvalPreview": true,
  "brokerBeerWinePreview": true,
  "ndaHref": "/listings/fllm-fishman/nda?lang=es",
  "showPreviewFinancingCalculator": true,
  "singleExternalLinks": true,
  "businessLabel": "Restaurante japonés en Boca Ratón",
  "businessLabelLinkUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
  "heroSummary": "Restaurante de sushi, sashimi y rollos especiales con 52 asientos interiores, terraza y cocina profesional equipada en Boca Ratón.",
  "broker": {
    "name": "Hanna Fishman",
    "brokerage": "VR Business Brokers · Boca Raton",
    "phone": "(561) 528-1433",
    "email": "hanna@vrbocaraton.com",
    "website": "https://vrbocaraton.com/our-team/",
    "listingUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
    "photo": "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg",
    "credential": "Intermediaria de negocios"
  },
  "additionalSellerIntro": "Este local en un centro comercial de Boca Ratón lleva casi dos décadas dedicado a la cocina japonesa. El negocio cuenta con seis empleados, servicio en el salón y en la terraza, y entregas por Uber Eats y DoorDash.",
  "packageIncludes": "La venta de activos incluye mobiliario, instalaciones, equipos e inventario. La cocina cuenta con campana industrial y trampa de grasa. Solicite a Hanna la lista de equipos y las condiciones de cesión del contrato de alquiler.",
  "businessMetrics": [
    {
      "label": "Asientos interiores",
      "value": "52"
    },
    {
      "label": "Superficie",
      "value": "1,492 pies²"
    },
    {
      "label": "Alquiler mensual",
      "value": "$5,933.60"
    },
    {
      "label": "Fin del contrato",
      "value": "30 abr 2031"
    },
    {
      "label": "Empleados",
      "value": "6"
    },
    {
      "label": "Año de apertura",
      "value": "2006"
    },
    {
      "label": "Inventario incluido",
      "value": "$7,500"
    },
    {
      "label": "Mejoras del local",
      "value": "$30,000"
    },
    {
      "label": "Mobiliario y equipos",
      "value": "Incluidos"
    }
  ],
  "opportunitiesHeading": "Puntos destacados de la oferta",
  "opportunities": [
    "Mantenga el menú de sushi o estudie otro concepto, sujeto al contrato de alquiler, los permisos y las obras necesarias.",
    "Compare las ventas en el local y a domicilio para evaluar el efecto de las comisiones de reparto en los márgenes.",
    "La persona propietaria dirige el restaurante y vende por mudanza."
  ],
  "transitionText": "La parte vendedora ofrece dos semanas de apoyo durante la transición sin costo adicional.",
  "confidentialityText": "Comuníquese con Hanna Fishman para firmar un acuerdo de confidencialidad antes de solicitar el nombre del restaurante, los estados financieros o una visita.",
  "sourceDisclosure": "Referencia BBF-1256-47526. Confirme los activos, el inventario y las condiciones del alquiler antes del cierre.",
  "countyContext": "Boca Ratón se encuentra al sur del condado de Palm Beach, entre Delray Beach y el límite con Broward. Para evaluar este local, compare la demanda al mediodía entre semana con los pedidos nocturnos y de fin de semana."
};

export default function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
