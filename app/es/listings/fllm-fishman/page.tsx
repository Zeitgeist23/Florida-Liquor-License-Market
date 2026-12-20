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
import "@/app/listings/[slug]/listing-detail.css";
import "@/app/listings/third-party-business-listing-standard.css";

export const dynamic = "force-dynamic";
const preview: Metadata = {
  "title": "Restaurante japonés en Boca Ratón + Licencia 2COP de cerveza y vino | Vista previa para la corredora",
  "description": "Vista previa para aprobación de Hanna Fishman. Restaurante de sushi atendido por sus propietarios, con 52 asientos interiores, terraza y cocina profesional equipada. El precio de $170,000 incluye equipos e inventario.",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
      "ja": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
      "zh-Hans": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh"
    }
  },
  "openGraph": {
    "title": "Restaurante japonés en Boca Ratón + Licencia 2COP de cerveza y vino | Vista previa para la corredora",
    "description": "Vista previa para aprobación de Hanna Fishman. Restaurante de sushi atendido por sus propietarios, con 52 asientos interiores, terraza y cocina profesional equipada. El precio de $170,000 incluye equipos e inventario.",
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
    "es": "/es/listings/fllm-fishman",
    "ja": "/listings/fllm-fishman/ja",
    "zh": "/listings/fllm-fishman/zh"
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
  "heroSummary": "Restaurante de sushi atendido por sus propietarios, con 52 asientos interiores, terraza y cocina profesional equipada. El precio de $170,000 incluye equipos e inventario.",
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
  "additionalSellerIntro": "Este local en un centro comercial de Boca Ratón alberga un restaurante japonés desde 2006. Los actuales propietarios asumieron la operación en 2026. El equipo de seis personas sirve sushi, sashimi y rollos especiales en el salón y la terraza. También se ofrecen pedidos para recoger y entregas por Uber Eats y DoorDash.",
  "packageIncludes": "Los activos suman $230,500, con $193,000 en mobiliario, instalaciones y equipos, $30,000 en mejoras del local y $7,500 en inventario. El precio de venta incluye las tres partidas. Son valores estimados del anuncio y no constituyen una tasación independiente. La venta excluye el inmueble.",
  "businessMetrics": [
    {
      "label": "Pago inicial",
      "value": "$170,000",
      "description": "El pago inicial anunciado equivale al precio total. No se anuncia financiación del vendedor."
    },
    {
      "label": "Total de activos",
      "value": "$230,500",
      "description": "Incluye las tres partidas que se detallan a continuación."
    },
    {
      "label": "Mobiliario y equipos",
      "value": "$193,000",
      "description": "La venta incluye mobiliario, instalaciones y equipos."
    },
    {
      "label": "Mejoras del local",
      "value": "$30,000",
      "description": "Confirme qué mejoras permanentes se transfieren según el contrato."
    },
    {
      "label": "Inventario incluido",
      "value": "$7,500",
      "description": "Verifique el inventario al cierre."
    },
    {
      "label": "Alquiler mensual",
      "value": "$5,933.60",
      "description": "Pago mensual total del local."
    },
    {
      "label": "Fin del contrato",
      "value": "30 abr 2031"
    },
    {
      "label": "Superficie",
      "value": "1,492 pies²"
    },
    {
      "label": "Asientos interiores",
      "value": "52",
      "description": "Los asientos de la terraza son adicionales."
    },
    {
      "label": "Equipo",
      "value": "6 personas",
      "description": "Incluye a los propietarios que trabajan en el negocio. Consulte con Hanna cómo se cubrirán los turnos de cocina tras la venta."
    },
    {
      "label": "Cocina japonesa desde",
      "value": "2006"
    },
    {
      "label": "Propietarios actuales desde",
      "value": "2026"
    },
    {
      "label": "Días de apertura",
      "value": "6 días/semana"
    },
    {
      "label": "Capacitación incluida",
      "value": "2 semanas"
    }
  ],
  "opportunitiesHeading": "Puntos destacados de la oferta",
  "opportunities": [
    "La cocina cuenta con campana industrial y trampa de grasa, dos elementos importantes para acondicionar un restaurante.",
    "Abre de domingo a martes y los jueves de 11:30 a 21:30, y los viernes y sábados de 11:30 a 22:00. Cierra los miércoles.",
    "El contrato de alquiler vence el 30 de abril de 2031. Consulte con Hanna las condiciones de cesión y renovación antes de presentar una oferta.",
    "Los propietarios venden por mudanza. Pregunte a Hanna qué tareas realizan en la cocina y qué turnos tendría que cubrir el comprador."
  ],
  "transitionText": "Los vendedores ofrecen dos semanas de capacitación sin costo adicional.",
  "confidentialityText": "Utilice el enlace anterior para firmar el acuerdo de confidencialidad y solicitar información. Coordine todas las visitas con Hanna Fishman.",
  "sourceDisclosure": "BBF-1256-47526 · Verifique la lista de equipos, el inventario y la titularidad de las mejoras permanentes antes del cierre.",
  "countyContext": "Boca Ratón se encuentra al sur del condado de Palm Beach, entre Delray Beach y el límite con Broward. Para evaluar este local, compare la demanda al mediodía entre semana con los pedidos nocturnos y de fin de semana."
};

export async function generateMetadata():Promise<Metadata>{
  if(!await isPublished()) return preview;
  const title="Restaurante japonés en Boca Ratón + Licencia 2COP de cerveza y vino | FLLM";
  return {...preview,title,description:config.heroSummary,robots:{index:true,follow:true},openGraph:{...preview.openGraph,title,description:config.heroSummary}};
}
export default async function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={{...config,approvalPreview:!(await isPublished())}} />;
}
