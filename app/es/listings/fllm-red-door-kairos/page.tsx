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
  "title": "Restaurante y salón de eventos en Alachua + 4COP SFS / SRX | Broker Preview",
  "description": "Vista previa para aprobación del propietario de un restaurante y salón de eventos en Gainesville con licencia completa 4COP SFS / SRX.",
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
  "packagePrice": "$175,000",
  "packagePriceNumber": 175000,
  "sellerDirect": true,
  "approvalPreview": true,
  "directSfsSellerPreview": true,
  "showPreviewFinancingCalculator": true,
  "businessLabelLinkUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
  "canonicalPath": "/es/listings/fllm-red-door-kairos",
  "locale": "es",
  "askingPrice": "Sin valor separado",
  "businessLabel": "The Red Door & Kairos — restaurante y salón de eventos",
  "heroSummary": "Restaurante y salón de eventos en Gainesville ofrecidos en venta o para una sociedad operativa activa. Los $175,000 anunciados corresponden al negocio; el propietario busca un socio operador con al menos $75,000 disponibles. El local está asociado con una licencia completa 4COP SFS / SRX.",
  "broker": {
    "name": "Jefferey Morton",
    "brokerage": "The Red Door & Kairos",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
    "credential": "Contacto directo del vendedor · nombre del anuncio público"
  },
  "additionalSellerIntro": "Un concepto gastronómico de apertura reciente junto a un salón de eventos establecido en el centro de Gainesville. El salón abrió en enero de 2025 y el restaurante en agosto de 2026. Un operador con experiencia puede consultar directamente con el vendedor sobre una sociedad de gestión activa o la compra del negocio.",
  "packageIncludes": "La oferta anunciada incluye muebles, instalaciones, equipo e inventario. Ocupa un local arrendado con cocina independiente y espacios para eventos. Los activos exactos, derechos de arrendamiento y alcance de la compra o sociedad operativa requieren confirmación del vendedor.",
  "businessMetrics": [
    {
      "label": "Ingresos brutos",
      "value": "$400,000",
      "description": "Importe anunciado; no se especifica el período ni la asignación entre el restaurante y el salón. Solicite estados financieros recientes; no es una proyección."
    },
    {
      "label": "Flujo de caja (SDE)",
      "value": "No divulgado"
    },
    {
      "label": "Precio de venta del negocio",
      "value": "$175,000",
      "description": "Precio de compra anunciado para el negocio, sin valor independiente de la licencia."
    },
    {
      "label": "Capital para socio operador",
      "value": "$75,000 mínimo",
      "description": "Capital disponible para un socio operador activo; funciones y condiciones a tratar con el vendedor."
    },
    {
      "label": "Clasificación de la licencia",
      "value": "4COP SFS / SRX",
      "href": "/license-types/4cop-sfs-restaurant",
      "description": "Clasificación facilitada para la revisión del propietario; el estado y los requisitos deben comprobarse ante el DBPR."
    },
    {
      "label": "Local",
      "value": "15,000 pies² arrendados",
      "description": "Superficie anunciada; confirme el local exacto incluido en la compra o sociedad."
    },
    {
      "label": "Alquiler mensual",
      "value": "$16,300",
      "description": "Alquiler mensual anunciado; confirme la distribución de costos y cargos adicionales."
    },
    {
      "label": "Vencimiento del contrato",
      "value": "3 de marzo de 2032"
    },
    {
      "label": "Muebles, instalaciones y equipo",
      "value": "$300,000",
      "description": "Valor anunciado como incluido; no tasado independientemente ni sumado al precio de venta."
    },
    {
      "label": "Inventario",
      "value": "$20,000",
      "description": "Importe anunciado como incluido; confirme cantidad, valoración y alcance."
    },
    {
      "label": "Empleados",
      "value": "3 a tiempo completo · 2 contratistas",
      "description": "Personal anunciado; confirme situación laboral y contratos vigentes."
    },
    {
      "label": "Establecido",
      "value": "2024",
      "description": "Fecha del anuncio; el salón abrió en enero de 2025 y el restaurante en agosto de 2026."
    }
  ],
  "opportunitiesHeading": "Aspectos destacados de la oferta",
  "opportunities": [
    "Dirigir las operaciones diarias de un concepto gastronómico junto a un salón de eventos o negociar la compra del negocio.",
    "Aprovechar la cocina independiente y las instalaciones para eventos, bodas, reuniones privadas y servicio de bebidas, sujeto a las licencias aplicables.",
    "Considerar el inventario y equipo anunciados como incluidos, sujetos a la debida diligencia y confirmación de los activos incluidos.",
    "Tratar directamente con el vendedor las responsabilidades operativas, el arrendamiento y cualquier financiación del vendedor, sin garantía de aprobación o condiciones."
  ],
  "transitionText": "El apoyo y la capacitación dependen de la estructura de la transacción y deben acordarse directamente con el vendedor.",
  "confidentialityText": "Los estados financieros, términos de arrendamiento, alcance exacto de la oferta y documentos de licencia deben revisarse directamente con el vendedor. No se afirma una valoración ni verificación independiente de cifras financieras o estado de licencia.",
  "sourceDisclosure": "Fuente: anuncio de BizBuySell n.º 2389408, revisado el 30 de diciembre de 2026. Las cifras son los importes anunciados. La clasificación de licencia procede de las notas de revisión del propietario. El correo es un contacto público del restaurante, sujeto a confirmación antes de publicar.",
  "countyContext": "El condado de Alachua incluye Gainesville, la Universidad de Florida, centros de salud, comunidades residenciales y un mercado céntrico para restaurantes y salones de eventos."
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
