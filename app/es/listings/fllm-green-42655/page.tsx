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
  "title": {
    "absolute": "Activos de restaurante y bar en Pinellas | Requisitos 4COP SFS | Broker Preview"
  },
  "description": "Vista previa para aprobación del corredor. Venta de activos de restaurante y bar en St. Petersburg por $350,000, anuncio 42655 de Green & Co.",
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-green-42655",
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
    "url": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-green-42655",
    "title": "Activos de restaurante y bar en Pinellas | Requisitos 4COP SFS | Broker Preview",
    "description": "Vista previa para aprobación del corredor. Venta de activos de restaurante y bar en St. Petersburg por $350,000, anuncio 42655 de Green & Co.",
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
    "title": "Activos de restaurante y bar en Pinellas | Requisitos 4COP SFS | Broker Preview",
    "description": "Vista previa para aprobación del corredor. Venta de activos de restaurante y bar en St. Petersburg por $350,000, anuncio 42655 de Green & Co."
  }
};

const config = defineOfficial4CopSfsBusinessListing({
  "listingReference": "FLLM-GREEN-42655",
  "canonicalPath": "/es/listings/fllm-green-42655",
  "locale": "es",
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
  "askingPrice": "Sin valor independiente",
  "askingPriceNumber": 0,
  "packagePrice": "$350,000",
  "packagePriceNumber": 350000,
  "packagePricePhrase": "conjunto de activos es de",
  "previewLicenseNote": "Solo activos · Se requiere aprobación de la División",
  "businessLabel": "Activos de restaurante y bar",
  "businessLabelLinkUrl": "https://greenandco.biz/friendly-restaurant-and-bar/",
  "heroSummary": "Venta de activos en St. Petersburg con cocina equipada, bar de cócteles y pub contiguo en un edificio histórico renovado.",
  "broker": {
    "name": "Richard Green",
    "brokerage": "Green & Co. Business Brokers",
    "phone": "(800) 648-2620",
    "email": "info@greenandco.biz",
    "website": "https://greenandco.biz/richard-green-business-broker/",
    "listingUrl": "https://greenandco.biz/friendly-restaurant-and-bar/",
    "photo": "https://www.floridaliquorlicensemarket.com/api/green-42655-photo",
    "credential": "Fundador y corredor de negocios"
  },
  "additionalSellerIntro": "El restaurante actual prepara el brunch en su propia cocina y sirve cócteles artesanales. El pub contiguo añade otra zona de servicio. Green & Co. ofrece solo los activos en el anuncio 42655.",
  "packageIncludes": "La venta comprende las mejoras del restaurante y bar, el mobiliario, las instalaciones y el equipo. Confirme con Green & Co. el inventario y los términos del arrendamiento. Según la correduría, el restaurante opera con una licencia 4COP SFS vinculada al local autorizado. La compra de activos no autoriza por sí sola la venta de alcohol. Quien adquiera el restaurante como negocio en el mismo local puede solicitar el cambio de titularidad con el formulario ABT-6002. Si la operación no reúne los requisitos para el traspaso, el comprador deberá solicitar una nueva licencia mediante el ABT-6001 para vender bebidas alcohólicas bajo esta categoría. La División debe aprobar la solicitud y el establecimiento debe cumplir los requisitos aplicables.",
  "businessMetrics": [
    {
      "label": "Precio de venta del negocio",
      "value": "$350,000",
      "description": "Precio solicitado solo por los activos. Solicite un desglose antes de presentar una oferta."
    },
    {
      "label": "Ingresos brutos",
      "value": "Más de $1 millón",
      "description": "Ventas anuales de la operación actual. No representan beneficios ni garantizan ventas futuras."
    },
    {
      "label": "Superficie",
      "value": "Aprox. 4,000 pies²",
      "description": "Superficie total del local. Verifique por separado la superficie de servicio que cumple los requisitos."
    },
    {
      "label": "Equipo",
      "value": "$200,000",
      "description": "Valor estimado del equipo. Verifique su estado, titularidad y gravámenes."
    },
    {
      "label": "Mejoras del local",
      "value": "$350,000",
      "description": "Estimación de las mejoras del local arrendado. La venta no incluye el inmueble."
    },
    {
      "label": "Inventario",
      "value": "$25,000",
      "description": "Estimación inicial. Confirme los artículos incluidos y el ajuste de precio al cierre."
    },
    {
      "label": "Personal",
      "value": "8 a tiempo completo · 8 parcial",
      "description": "Plantilla actual. Consulte al corredor sobre la continuidad del personal."
    },
    {
      "label": "Apoyo del vendedor",
      "value": "14 días",
      "description": "El vendedor ofrece orientación sin costo adicional."
    }
  ],
  "opportunitiesHeading": "Aspectos destacados de la oferta",
  "opportunities": [
    "Aproveche la cocina comercial equipada y los comedores amueblados.",
    "Ofrezca un ambiente distinto en el pub contiguo.",
    "Evalúe el concepto de brunch o diseñe otro menú compatible con el uso autorizado.",
    "Confirme la cesión del contrato y los requisitos de licencia antes de cambiar de concepto."
  ],
  "transitionText": "El vendedor ofrece 14 días de orientación sin costo adicional. Confirme el calendario en el contrato de compraventa.",
  "confidentialityText": "consulte con Green & Co. la dirección exacta, el contrato de arrendamiento, los registros financieros, la lista de activos y los documentos de la licencia.",
  "countyContext": "St. Petersburg se encuentra en la bahía de Tampa, al sur del condado de Pinellas. Al revisar las ventas por día y hora, conviene comparar el servicio de brunch con la actividad nocturna del pub contiguo."
});

export default function Green42655Preview() {
  return <FeaturedThirdPartyBusinessListingPage config={config} />;
}
