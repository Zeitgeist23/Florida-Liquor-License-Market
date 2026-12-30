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
  "title": "Inversor o socio operador desde $75,000 | The Red Door & Kairos | Vista previa",
  "description": "Vista previa para aprobación: Jeffrey Morton busca un inversor pasivo o socio operador activo con al menos $75,000 en capital líquido para un restaurante y salón de eventos en Gainesville con licencia 4COP SFS / SRX declarada por el propietario.",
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
  "showPreviewFinancingCalculator": false,
  "businessLabelLinkUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
  "canonicalPath": "/es/listings/fllm-red-door-kairos",
  "locale": "es",
  "askingPrice": "Sin valor separado",
  "businessLabel": "The Red Door & Kairos — Se busca inversor o socio operador",
  "heroSummary": "Jeffrey Morton busca un último socio con al menos $75,000 en capital líquido para The Red Door & Kairos, un restaurante de apertura reciente junto a un salón de eventos en el centro de Gainesville. Se contempla un inversor pasivo o un socio operador activo. El precio de venta del negocio de $175,000 figura por separado en el anuncio original; no es la aportación requerida al socio. Licencia 4COP SFS / SRX declarada por el propietario.",
  "broker": {
    "name": "Jeffrey Morton",
    "brokerage": "The Red Door & Kairos",
    "phone": "(334) 332-2523",
    "email": "Jeff@thedooris.red",
    "website": "https://thedooris.red/",
    "listingUrl": "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/",
    "credential": "Contacto directo del vendedor · nombre del anuncio público"
  },
  "additionalSellerIntro": "Jeffrey Morton indica que queda una oportunidad de incorporación como socio. Un inversor pasivo puede tratar su participación con el propietario; un operador experimentado puede conversar sobre la gestión diaria activa. El salón de eventos abrió en enero de 2025 y el restaurante en agosto de 2026. La participación, responsabilidades, estructura y condiciones aún no se han concretado para esta vista previa.",
  "packageIncludes": "El paquete de venta anunciado incluye muebles, instalaciones, equipo e inventario en un local arrendado con cocina independiente y espacios para eventos. Toda participación del socio en los activos, derechos de arrendamiento, obligaciones y alcance de la operación requiere confirmación directa de Jeffrey Morton.",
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
      "label": "Capital mínimo del socio",
      "value": "$75,000",
      "description": "Capital líquido para un inversor pasivo o un socio operador activo; condiciones por confirmar."
    },
    {
      "label": "Modalidades de asociación",
      "value": "Inversor pasivo o socio operador",
      "description": "Una oportunidad restante, según el propietario."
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
  "opportunitiesHeading": "Aspectos destacados de la oportunidad de asociación",
  "opportunities": [
    "Queda una oportunidad de incorporación como socio, según el propietario; mínimo de $75,000 en capital líquido.",
    "Inversor pasivo: trate directamente con Jeffrey Morton una posible participación pasiva; no se indican rendimientos, distribuciones, porcentajes de participación ni condiciones de reembolso.",
    "Socio operador activo: trate directamente con el propietario la gestión del restaurante y eventos, las responsabilidades y las condiciones de participación.",
    "Restaurante de apertura reciente junto a un salón de eventos establecido, con cocina e instalaciones independientes; revise los estados financieros, obligaciones de arrendamiento y licencias antes de tomar cualquier decisión."
  ],
  "transitionText": "Las responsabilidades operativas, derechos de decisión, apoyo y capacitación están sujetos a acuerdo con Jeffrey Morton.",
  "confidentialityText": "Los $75,000 son el capital mínimo para el socio declarado por el propietario, no un precio de compra, préstamo, rendimiento garantizado ni porcentaje de participación confirmado. Los estados financieros, obligaciones, documentos de asociación, arrendamiento y estado de la licencia requieren revisión independiente. FLLM solo ofrece publicidad y no organiza inversiones, recibe fondos ni actúa como intermediario. Todas las consultas se dirigen al propietario.",
  "sourceDisclosure": "Fuente: anuncio de BizBuySell n.º 2389408, revisado el 30 de diciembre de 2026, para los detalles de venta y cifras anunciadas. Las modalidades de asociación, capital mínimo, una oportunidad restante y clasificación de licencia fueron comunicadas por el propietario a James Wigg. Condiciones y disponibilidad sujetas a aprobación del propietario; el correo es un contacto público del restaurante pendiente de confirmación antes de publicar.",
  "countyContext": "El condado de Alachua incluye Gainesville, la Universidad de Florida, centros de salud, comunidades residenciales y un mercado céntrico para restaurantes y salones de eventos.",
  "packagePricePhrase": "precio de venta del negocio es",
  "partnerCapital": "$75,000"
});

export default function RedDoorKairosOwnerReviewPage() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
