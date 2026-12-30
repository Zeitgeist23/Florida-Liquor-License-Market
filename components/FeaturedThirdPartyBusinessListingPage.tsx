import {brokerText} from "@/lib/broker-listing-languages";
import Link from "next/link";
import { countyListingDescription } from "@/lib/county-listing-descriptions";

import FloridaCountyMap from "@/components/FloridaCountyMap";
import HeaderNavMenus from "@/components/HeaderNavMenus";
import ListingBrokerInquiryForm, { BrokerContactLink, ListingSidebarLoanCalculator } from "@/components/ListingBrokerInquiryForm";
import ListingViewCount from "@/components/ListingViewCount";
import {
  FeaturedBrokerBusinessInteractions,
  FeaturedBrokerEmailCopyButton,
} from "@/components/FeaturedThirdPartyBusinessListingInteractions";

export type FeaturedBusinessMetric = {
  label: string;
  value: string;
  description?: string;
  href?: string;
};

type SellerFinancingDisclosure = {
  offered: true;
  source: "broker-reported" | "seller-reported";
  advertisedRate?: string;
  termsSummary: string;
};

type SbaFinancingDisclosure = {
  status: "broker-advertised" | "lender-reviewed";
  termsSummary: string;
};

export type FeaturedThirdPartyBusinessListingConfig = {
  listingReference: string;
  canonicalPath: string;
  locale?: "en" | "es" | "ja" | "zh";
  languageAlternates?: { en: string; es: string; ja?:string; zh?:string };
  county: string;
  countyHref: string;
  countyValueHref: string;
  countyCities: string;
  countyPopulation?: string;
  countyPopulationEstimateYear?: string;
  annualLicenseFee?: string;
  askingPrice: string;
  askingPriceNumber: number;
  marketMedianAskingPrice?: string;
  marketMedianAskingPriceNumber?: number;
  packagePrice: string;
  packagePriceNumber: number;
  /** Minimum partner capital for a direct-seller approval preview; separate from the business-sale asking price. */
  partnerCapital?: string;
  /** Separate event venue website for an owner partnership preview. */
  partnerVenueWebsite?: string;
  licenseType: "4COP Quota" | "3PS Quota / Package Store" | "4COP SFS/SRX" | "2COP Beer & Wine" | "Liquor License Included";
  licenseClass?: "quota" | "sfs" | "2cop";
  sellerDirect?: boolean;
  approvalPreview?: boolean;
  previewLicenseNote?: string;
  ndaHref?: string;
  brokerBeerWinePreview?: boolean;
  directQuotaPreview?: boolean;
  directSfsSellerPreview?: boolean;
  showPreviewFinancingCalculator?: boolean;
  quotaLeaseOnly?: boolean;
  quotaLeaseSummary?: string;
  licenseAvailableSeparately?: boolean;
  separateLicenseOfferSummary?: string;
  businessLabel: string;
  businessLabelLinkUrl?: string;
  businessLabelBodyBold?: boolean;
  packagePriceExternalLink?: boolean;
  packagePricePhrase?: string;
  heroSummary: string;
  broker: {
    name: string;
    brokerage: string;
    phone: string;
    email: string;
    website: string;
    listingUrl: string;
    photo?: string;
    credential?: string;
  };
  additionalSellerIntro: string;
  additionalSellerIntroLinkText?: string;
  packageIncludes: string;
  businessMetrics: FeaturedBusinessMetric[];
  sellerFinancing?: SellerFinancingDisclosure;
  sbaFinancing?: SbaFinancingDisclosure;
  opportunitiesHeading: string;
  opportunities: string[];
  transitionText?: string;
  confidentialityText: string;
  sourceDisclosure?: string;
  countyContext: string;
  singleExternalLinks?: boolean;
  sourceListingLinkLabel?: string;
};

function phoneHref(phone: string) {
  return "tel:" + phone.replace(/[^\d+]/g, "");
}

const FLLM_SITE_URL = "https://www.floridaliquorlicensemarket.com";

function absoluteFeaturedImageUrl(photo?: string) {
  if (!photo) return "";
  if (/^https?:\/\//i.test(photo)) return photo;
  return `${FLLM_SITE_URL}${photo.startsWith("/") ? photo : `/${photo}`}`;
}

function standardizeBusinessMetrics(
  metrics: FeaturedBusinessMetric[],
  isSpanish: boolean,
) {
  const normalize = (label: string) =>
    label.toLowerCase().replace(/[^a-z0-9áéíóúüñ]+/g, " ").trim();

  const grossIndex = metrics.findIndex((metric) => {
    const label = normalize(metric.label);
    return label.includes("gross revenue") || label.includes("ingresos brutos");
  });

  const cashFlowIndex = metrics.findIndex((metric) => {
    const label = normalize(metric.label);
    if (label.includes("adjusted") || label.includes("ajustad")) return false;
    return (
      label.includes("cash flow") ||
      label.includes("flujo de caja") ||
      label === "sde" ||
      label.includes("sde")
    );
  });

  const used = new Set<number>();
  const grossRevenue =
    grossIndex >= 0
      ? (used.add(grossIndex), metrics[grossIndex])
      : {
          label: isSpanish ? "Ingresos brutos" : "Gross Revenue",
          value: isSpanish ? "No divulgado" : "Not Disclosed",
        };

  const cashFlow =
    cashFlowIndex >= 0
      ? (used.add(cashFlowIndex), metrics[cashFlowIndex])
      : {
          label: isSpanish ? "Flujo de caja (SDE)" : "Cash Flow (SDE)",
          value: isSpanish ? "No divulgado" : "Not Disclosed",
        };

  return [
    grossRevenue,
    cashFlow,
    ...metrics.filter((_, index) => !used.has(index)),
  ];
}

function businessMetricTooltipDescription(
  metric: FeaturedBusinessMetric,
  isSpanish: boolean,
) {
  const label = metric.label.toLowerCase();

  const grossRevenueDefinition = isSpanish
    ? "Ingresos brutos son las ventas totales del negocio antes de restar gastos operativos, nómina, renta, costo de ventas, intereses, impuestos, depreciación, amortización u otros gastos."
    : "Gross revenue is the business's total sales before subtracting operating expenses, payroll, rent, cost of goods sold, interest, taxes, depreciation, amortization, or other expenses.";

  const sdeDefinition = isSpanish
    ? "SDE significa Ganancias Discrecionales del Vendedor: una medida común en ventas de pequeñas empresas que estima el beneficio financiero disponible para un propietario-operador, normalmente ajustando las ganancias por la compensación de un propietario y ciertos gastos discrecionales o no recurrentes."
    : "SDE means Seller's Discretionary Earnings: a common small-business sale metric estimating the financial benefit available to one owner-operator, generally adjusting earnings for one owner's compensation and certain discretionary or nonrecurring expenses.";

  const cashFlowDefinition = isSpanish
    ? "Flujo de caja describe el dinero que genera el negocio después de sus gastos operativos. En anuncios de negocios, una cifra llamada “Cash Flow” puede ser una medida ajustada del corredor y no necesariamente flujo de efectivo GAAP; revise cómo fue calculada."
    : "Cash flow describes money generated by the business after operating expenses. In business-for-sale listings, a figure labeled “Cash Flow” may be a broker-adjusted earnings measure rather than GAAP cash flow, so buyers should review how it was calculated.";

  let definition = "";
  if (label.includes("gross revenue") || label.includes("ingresos brutos")) {
    definition = grossRevenueDefinition;
  } else if (label.includes("cash flow") && label.includes("sde")) {
    definition = isSpanish
      ? `${cashFlowDefinition} En esta tarjeta, “Cash Flow (SDE)” utiliza SDE como la medida de flujo de caja del anuncio. ${sdeDefinition}`
      : `${cashFlowDefinition} On this card, “Cash Flow (SDE)” uses SDE as the listing's cash-flow measure. ${sdeDefinition}`;
  } else if (
    label === "sde" ||
    label.includes("seller's discretionary earnings") ||
    label.includes("seller’s discretionary earnings") ||
    label.includes("ganancias discrecionales")
  ) {
    definition = sdeDefinition;
  } else if (label.includes("cash flow") || label.includes("flujo de caja")) {
    definition = cashFlowDefinition;
  }

  if (!definition) return metric.description;
  if (!metric.description) return definition;
  return `${definition} ${metric.description}`;
}

function buildInquiryHref(config: FeaturedThirdPartyBusinessListingConfig) {
  const params = new URLSearchParams({
    source: "featured-business-package",
    listing: `${config.listingReference} — ${config.county} — ${config.licenseType} — ${config.askingPrice}`,
    ref: config.listingReference,
    county: config.county,
    license_type: config.licenseType,
    business_type: config.businessLabel,
    asking_price: config.partnerCapital || config.packagePrice,
    listing_status: "Available / Broker confirmation required",
    listing_url: config.canonicalPath,
  });
  return `/contact?${params.toString()}`;
}

export default function FeaturedThirdPartyBusinessListingPage({
  config,
}: {
  config: FeaturedThirdPartyBusinessListingConfig;
}) {
  const isSpanish = config.locale === "es";
  const tr = (english: string, spanish: string) => brokerText(config.locale,english,spanish);
  const east = config.locale==="ja" || config.locale==="zh";
  const local = (ja:string,zh:string)=>config.locale==="ja"?ja:zh;
  const countyLabel = east ? local("パームビーチ郡","棕榈滩县") : config.county;
  const ndaLink = config.ndaHref ? <a href={config.ndaHref} style={{display:"inline-block",color:"#6de4f7",fontWeight:750,textDecoration:"underline",textUnderlineOffset:4,padding:"10px 0",fontSize:16}}>{tr("Review & Sign NDA →","Revisar y firmar el acuerdo de confidencialidad →")}</a> : null;
  const statusLabel = config.approvalPreview
    ? config.sellerDirect
      ? tr("Seller review preview", "Vista previa para revisión de la vendedora")
      : tr("Broker review preview", "Vista previa para revisión del corredor")
    : config.sellerDirect
      ? tr("Available / Seller confirmation required", "Disponible / Confirmación de la vendedora requerida")
      : tr("Available / Broker confirmation required", "Disponible / Confirmación del corredor requerida");
  const statusCardLabel = config.approvalPreview ? tr("Preview", "Vista previa") : east ? local("売出中","在售") : tr("Available", "Disponible");
  const inquiryHref = buildInquiryHref(config);
  const shortLicenseType =
    config.licenseType === "2COP Beer & Wine"
      ? "2COP"
      : config.licenseType === "4COP Quota"
      ? "4COP Quota"
      : config.licenseType === "4COP SFS/SRX"
        ? "4COP SFS / SRX"
        : config.licenseType === "Liquor License Included"
          ? "Liquor License"
          : "3PS Quota";
  const isUnknownLicense = config.licenseType === "Liquor License Included";
  const quotaPreview = config.approvalPreview && isUnknownLicense && config.licenseClass === "quota";
  const brokerEmailForm = ["FLLM-ANTEZZA", "FLLM-MELLO", "FLLM-DESAMOURS", "FLLM-RUMIJA"].includes(config.listingReference);
  const includedOnly = config.listingReference === "FLLM-ANTEZZA";
  const directQuota = config.approvalPreview && config.directQuotaPreview && config.licenseType === "4COP Quota";
  const isSfsListing = config.licenseClass === "sfs" || config.licenseType === "4COP SFS/SRX";
  const directSfsSeller = Boolean(config.approvalPreview && config.sellerDirect && config.directSfsSellerPreview && isSfsListing && config.broker.email);
  const partnerCapital = directSfsSeller ? config.partnerCapital : undefined;
  const is2copListing = config.licenseClass === "2cop" || config.licenseType === "2COP Beer & Wine";
  const beerWinePreview = is2copListing && config.brokerBeerWinePreview;
  const isNonQuotaBusiness = isSfsListing || is2copListing;
  const isQuotaLeaseOnly = Boolean(config.quotaLeaseOnly && config.licenseType === "4COP Quota");
  const isSeparateQuotaOffer = Boolean(
    config.licenseAvailableSeparately && config.licenseType === "4COP Quota",
  );
  const usesBusinessFinancing = isNonQuotaBusiness || isQuotaLeaseOnly;
  const quotaLeaseSummary =
    config.quotaLeaseSummary ??
    tr("4COP Quota available via lease · License not offered for sale", "4COP de cupo disponible mediante arrendamiento · La licencia no se ofrece a la venta");
  const separateLicenseOfferSummary =
    config.separateLicenseOfferSummary ??
    tr("4COP Quota offered separately · Seller financing available", "4COP de cupo ofrecida por separado · Financiamiento del vendedor disponible");
  const countyShort = config.county.replace(/\s+County$/i, "");
  const isWeSellRestaurantsBroker =
    config.broker.brokerage.trim().toLowerCase() === "we sell restaurants";
  const isRestaurantBusiness = /restaurant/i.test(`${config.businessLabel} ${config.heroSummary}`);
  const hasFinancingDisclosure = Boolean(
    config.sellerFinancing || config.sbaFinancing,
  );
  const standardizedBusinessMetrics = standardizeBusinessMetrics(
    config.businessMetrics,
    isSpanish,
  );
  const quotaMarketReference = config.marketMedianAskingPrice ?? config.askingPrice;
  const quotaMarketReferenceNumber =
    config.marketMedianAskingPriceNumber ?? (includedOnly ? config.packagePriceNumber : config.askingPriceNumber);
  const usesFllmMedian = Boolean(
    config.marketMedianAskingPrice && config.marketMedianAskingPriceNumber,
  );
  const featuredImageUrl = absoluteFeaturedImageUrl(config.broker.photo);
  const featuredImageStructuredData = featuredImageUrl
    ? [
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: config.businessLabel,
          url: `${FLLM_SITE_URL}${config.canonicalPath}`,
          image: featuredImageUrl,
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: featuredImageUrl,
            contentUrl: featuredImageUrl,
            caption: `${config.broker.name} — ${config.businessLabel}`,
          },
          about: {
            "@type": "Thing",
            name: config.businessLabel,
          },
          isPartOf: {
            "@type": "WebSite",
            name: "Florida Liquor License Market",
            url: FLLM_SITE_URL,
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Person",
          name: config.broker.name,
          image: featuredImageUrl,
          worksFor: {
            "@type": "Organization",
            name: config.broker.brokerage,
          },
          url: `${FLLM_SITE_URL}${config.canonicalPath}`,
        },
      ]
    : [];

  return (
    <main
      className="results-page marketplace-listing-page"
      data-featured-broker-listing={config.listingReference}
      data-featured-broker-business-listing="true"
      data-listing-template={isSfsListing ? "fllm-4cop-sfs-business-listing-v1" : undefined}
      data-seller-direct={config.sellerDirect ? "true" : undefined}
      data-approval-preview={config.approvalPreview ? "true" : undefined}
      lang={config.locale==="zh"?"zh-Hans":config.locale||"en"}
    >
      {featuredImageStructuredData.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(featuredImageStructuredData).replaceAll("<", "\\u003c"),
          }}
        />
      ) : null}

      <FeaturedBrokerBusinessInteractions
        listingReference={config.listingReference}
      />

      <style>{`
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-kicker{font-size:12px!important;font-weight:900;letter-spacing:.075em;text-transform:uppercase}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-kicker::after{content:none!important;display:none!important}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong{font-size:20px!important;line-height:1.2!important}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong::before,.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong::after{content:none!important;display:none!important}
        .featured-business-package-alert{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 0;color:#d7e2e8;font-size:14px;font-weight:750;line-height:1.45}.results-page.marketplace-listing-page[data-featured-broker-listing="FLLM-VLASOVA"] .featured-business-seller-link{font-weight:400!important}.results-page.marketplace-listing-page[data-featured-broker-listing="FLLM-RUMIJA"] .featured-business-seller-link{color:#d98282!important;-webkit-text-fill-color:#d98282!important;font-weight:400!important;text-decoration:none!important;text-shadow:none!important}.results-page.marketplace-listing-page[data-featured-broker-listing="FLLM-RUMIJA"] .featured-business-seller-link:hover,.results-page.marketplace-listing-page[data-featured-broker-listing="FLLM-RUMIJA"] .featured-business-seller-link:focus-visible{color:#e79a9a!important;-webkit-text-fill-color:#e79a9a!important;font-weight:400!important;text-decoration:underline!important;outline:none}.featured-business-package-badge{display:inline-flex;align-items:center;min-height:25px;padding:0 9px;border:1px solid #efaa10;border-radius:4px;color:#071a3a;background:#efaa10;font-size:9px;font-weight:950;letter-spacing:.07em;text-transform:uppercase}.featured-business-package-alert strong{color:#f1b53a}.featured-business-label-link{text-decoration:none!important;transition:color .16s ease,border-color .16s ease}.featured-business-label-link--hero{color:inherit!important;font-weight:inherit!important;text-shadow:none!important;border-bottom:1px solid rgba(215,226,232,.34)}.featured-business-label-link--hero:hover,.featured-business-label-link--hero:focus-visible{color:#fff!important;border-bottom-color:rgba(255,255,255,.72);outline:none}.featured-business-label-link--body{color:#54dbc8!important;-webkit-text-fill-color:#54dbc8!important;font-weight:400!important;text-shadow:none!important;border-bottom:0!important}.featured-business-label-link--body-bold{font-weight:400!important}.featured-business-label-link--body:hover,.featured-business-label-link--body:focus-visible{color:#7be8d8!important;-webkit-text-fill-color:#7be8d8!important;border-bottom:0!important;outline:none}.featured-business-sfs-lead{color:#f1a600!important;-webkit-text-fill-color:#f1a600!important}.featured-business-fee-link{color:#69d6ff!important;-webkit-text-fill-color:#69d6ff!important;font-weight:400!important;text-decoration:none!important}.featured-business-fee-link:hover,.featured-business-fee-link:focus-visible{color:#a8e9ff!important;-webkit-text-fill-color:#a8e9ff!important;text-decoration:underline!important}.package-business-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:17px 0;overflow:visible}.package-business-metric{position:relative!important;display:block!important;min-width:0;min-height:96px;padding:16px!important;overflow:visible!important;border:1px solid rgba(226,165,30,.25);border-radius:8px;background:rgba(4,23,39,.72);color:inherit;text-decoration:none!important;cursor:help;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,background .16s ease}.package-business-metric--link{cursor:pointer}.package-business-metric:hover,.package-business-metric:focus-visible{z-index:100!important;transform:translateY(-2px);border-color:rgba(105,214,255,.82);background:rgba(9,38,58,.96);box-shadow:0 11px 24px rgba(0,0,0,.32),0 0 16px rgba(105,214,255,.12);outline:none}.package-business-metric>span:first-child{display:block;color:#69d6ff;font-size:10px;font-weight:900;letter-spacing:.06em;text-transform:uppercase}.package-business-metric>strong{display:block;margin-top:6px;color:#fff;font-size:15px}.package-business-tooltip{position:absolute!important;z-index:120!important;left:12px!important;right:12px!important;top:calc(100% + 8px)!important;bottom:auto!important;display:block!important;padding:11px 12px;border:1px solid rgba(105,214,255,.72);border-radius:7px;background:#071b2d!important;color:#dce8ef!important;box-shadow:0 14px 28px rgba(0,0,0,.42);font-size:12px!important;font-weight:400!important;letter-spacing:0!important;line-height:1.5!important;text-transform:none!important;opacity:0;visibility:hidden;transform:translateY(-5px);pointer-events:auto;transition:opacity .15s ease,visibility .15s ease,transform .15s ease}.package-business-tooltip:before{content:"";position:absolute;left:18px;bottom:100%;border:7px solid transparent;border-bottom-color:rgba(105,214,255,.72)}.package-business-tooltip:after{content:"";position:absolute;left:0;right:0;bottom:100%;height:9px;background:transparent}.package-business-tooltip small{display:block;margin-top:6px;color:#f1a600;font-size:10px;font-weight:900;letter-spacing:.04em;text-transform:uppercase}.package-business-metric:hover .package-business-tooltip,.package-business-metric:focus-visible .package-business-tooltip{opacity:1;visibility:visible;transform:translateY(0)}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .package-business-grid>.package-business-metric>.package-business-tooltip{color:#dce8ef!important;font-weight:400!important}.package-total{margin:18px 0;padding:16px 18px;border-left:4px solid #efa916;background:rgba(239,169,22,.07);color:#cbd6dd;line-height:1.7}.package-total strong{color:#f1b53a}.featured-business-financing{margin-top:16px;padding:18px;border:1px solid rgba(105,214,255,.32);border-radius:8px;background:rgba(4,23,39,.72)}.featured-business-financing>h3{margin:0 0 13px!important;color:#fff!important;font-size:18px!important;text-align:center}.featured-business-financing-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.featured-business-financing-grid:has(>article:only-child){grid-template-columns:minmax(0,1fr)}.featured-business-financing-card{display:flex;min-height:112px;flex-direction:column;justify-content:center;padding:17px 18px;border:1px solid rgba(241,166,0,.58);border-radius:7px;background:linear-gradient(145deg,#173653,#081b2d);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 22px rgba(0,0,0,.24)}.featured-business-financing-card>span{color:#69d6ff;font-size:10px;font-weight:900;letter-spacing:.075em;text-transform:uppercase}.featured-business-financing-card>strong{margin-top:5px;color:#f1a600;font:700 21px/1.12 Georgia,serif}.featured-business-financing-card>p{margin:8px 0 0!important;color:#d7e2e8!important;font-size:13px!important;line-height:1.55!important}.featured-business-financing-card>small{margin-top:7px;color:#93a7b5;font-size:10px;line-height:1.45}.marketplace-listing-broker-license{display:block;margin-top:4px;color:#9fb0bd;font-size:11px;font-weight:750}.marketplace-listing-broker-photo img{object-fit:cover}.package-confidential{font-size:12px;color:#9eb0be;line-height:1.6}.package-source-disclosure{font-size:11px;color:#8398a8;line-height:1.6}.featured-business-email-copy-row{display:inline-flex;align-items:center;gap:5px;width:fit-content;max-width:100%}.featured-business-copy-email-button{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:16px;height:16px;margin:0;padding:0;border:0;border-radius:0;background:transparent;color:#f1a600;font-size:13px;font-weight:900;line-height:1;cursor:pointer;box-shadow:none;appearance:none}.featured-business-call-broker-button{position:relative;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 7px 18px rgba(0,0,0,.28)}.featured-business-call-broker-label{display:block;opacity:1;line-height:inherit;white-space:nowrap;transition:opacity .14s ease}.featured-business-call-broker-phone{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;color:inherit;font:inherit;line-height:inherit;white-space:nowrap;pointer-events:none;transition:opacity .14s ease}.featured-business-call-broker-button:hover .featured-business-call-broker-label,.featured-business-call-broker-button:focus-visible .featured-business-call-broker-label{opacity:0}.featured-business-call-broker-button:hover .featured-business-call-broker-phone,.featured-business-call-broker-button:focus-visible .featured-business-call-broker-phone{opacity:1}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-disclosure-link{color:#d98282!important;-webkit-text-fill-color:#d98282!important;background:none!important;background-image:none!important;font-weight:400!important;text-shadow:none!important;text-decoration:none}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-disclosure-link:hover,.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-disclosure-link:focus-visible{color:#e79a9a!important;-webkit-text-fill-color:#e79a9a!important;filter:none!important;text-shadow:0 0 8px rgba(217,130,130,.22)!important;outline:none}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-sidebar-link strong{color:#f1a600!important;-webkit-text-fill-color:#f1a600!important}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-sidebar-link:hover strong,.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .we-sell-restaurants-sidebar-link:focus-visible strong{color:#ffc43d!important;-webkit-text-fill-color:#ffc43d!important}.featured-business-badge-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:0 0 10px}.featured-business-language-switch{display:flex;align-items:center;gap:7px;width:fit-content;margin:0;padding:6px 9px;border:1px solid rgba(105,214,255,.5);border-radius:999px;background:rgba(2,18,31,.72);color:#dce8ef;font-size:10px;font-weight:900;letter-spacing:.06em}.featured-business-language-switch svg{width:14px;height:14px;fill:none;stroke:#69d6ff;stroke-width:1.8}.featured-business-language-switch a{color:#dce8ef!important;text-decoration:none!important}.featured-business-language-switch a:hover,.featured-business-language-switch a:focus-visible{color:#fff!important;outline:none}.featured-business-language-switch [aria-current="page"]{color:#f1a600}.featured-business-language-divider{color:#69808f}@media(max-width:760px){.package-business-grid,.featured-business-financing-grid{grid-template-columns:1fr}}
      `}</style>

      <header className="results-header page-shell">
        <Link
          className="seller-brand"
          href="/"
          aria-label={tr("Florida Liquor License Market home", "Página principal de Florida Liquor License Market")}
        >
          <img
            src="/assets/brand-sharp.svg"
            alt="Florida Liquor License Market"
          />
        </Link>
        <HeaderNavMenus
          className="primary-nav listings-primary-nav"
          showContactLink
        />
      </header>

      <section className="marketplace-listing-hero">
        <div className="marketplace-listing-shell marketplace-listing-hero-grid">
          <div className="marketplace-listing-copy">
            <div className="marketplace-listing-breadcrumbs">
              <Link href={is2copListing ? "/listings?type=businesses-2cop" : isSfsListing ? "/listings?type=businesses-sfs" : "/businesses-with-quota-licenses"}>
                {is2copListing ? tr("Businesses With 2COP Beer & Wine Licenses", "Negocios con licencias 2COP de cerveza y vino") : isSfsListing ? tr("Businesses With 4COP SFS / SRX Licenses", "Negocios con licencias 4COP SFS / SRX") : tr("Businesses With Quota Licenses", "Negocios con licencias de cupo")}
              </Link>
              <span>›</span>
              <Link href={config.countyHref}>{countyLabel}</Link>
              <span>›</span>
              <strong>{config.listingReference}</strong>
            </div>
            <div className="featured-business-badge-row">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 27,
                  marginBottom: 0,
                  padding: "0 11px",
                  border: "1px solid #79ddff",
                  borderRadius: 5,
                  color: "#ffffff",
                  background: "linear-gradient(180deg,#22bde9,#087ba5)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,.35),0 5px 14px rgba(0,160,210,.18)",
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: ".065em",
                  textTransform: "uppercase",
                }}
              >
                {config.approvalPreview
                  ? config.sellerDirect
                    ? tr("Seller Review Preview", "Vista previa del vendedor")
                    : tr("Broker Review Preview", "Vista previa del corredor")
                  : east ? local("注目案件","精选项目") : tr("Featured Listing", "Anuncio destacado")}
              </span>
              {config.languageAlternates ? (
                <nav className="featured-business-language-switch" style={config.languageAlternates.ja?{maxWidth:"100%",width:"auto",flexWrap:"wrap",height:"auto",whiteSpace:"nowrap",fontSize:12}:undefined} aria-label={tr("Listing language", "Idioma del anuncio")}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c3 3.1 4.2 6.1 4.2 9S15 17.9 12 21M12 3C9 6.1 7.8 9.1 7.8 12S9 17.9 12 21" />
                  </svg>
                  {isSpanish || east ? <Link href={config.languageAlternates.en}>EN</Link> : <span aria-current="page">EN</span>}
                  <span className="featured-business-language-divider">|</span>
                  {isSpanish ? <span aria-current="page">ES</span> : <Link href={config.languageAlternates.es}>ES</Link>}
                  {config.languageAlternates.ja && <><span aria-hidden="true">|</span>{config.locale==="ja"?<span aria-current="page">日本語</span>:<Link lang="ja" href={config.languageAlternates.ja}>日本語</Link>}</>}
                  {config.languageAlternates.zh && <><span aria-hidden="true">|</span>{config.locale==="zh"?<span aria-current="page">简体中文</span>:<Link lang="zh-Hans" href={config.languageAlternates.zh}>简体中文</Link>}</>}
                </nav>
              ) : null}
            </div>
            <span className="marketplace-listing-kicker">
              {partnerCapital ? tr("Direct Owner Partnership Opportunity", "Oportunidad de asociación directa con el propietario") : config.sellerDirect ? tr("Direct Seller Business Listing", "Anuncio de negocio de venta directa") : tr("Featured Third-Party Broker Listing", "Anuncio destacado de corredor externo")}
            </span>
            <h1>
              <span className="marketplace-listing-title-line">
                {countyLabel}
              </span>
              <span className="marketplace-listing-title-line marketplace-listing-title-type">
                {config.businessLabel}
              </span>
              <span className="marketplace-listing-title-line">
{quotaPreview ? <span className="marketplace-license-series">{tr("+ Quota Liquor License","+ Licencia de licor de cupo limitado")}</span> : config.approvalPreview && config.previewLicenseNote && isSfsListing ? (
                  <>{tr("Licensing at this site", "Licencia del local")} · <span className="marketplace-license-series">4COP SFS</span></>
                ) : isUnknownLicense ? (
                  <>+ <span className="marketplace-license-series">Liquor License Included</span></>
                ) : isSpanish && isSfsListing ? (
                  <>+ Licencia completa de bebidas alcohólicas{" "}<span className="marketplace-license-series">{shortLicenseType.replace(" Quota", "")}</span></>
                ) : isSpanish && is2copListing ? (
                  <>+ Licencia <span className="marketplace-license-series">{shortLicenseType}</span> de cerveza y vino</>
                ) : isSpanish ? (
                  <>+ Licencia de cupo <span className="marketplace-license-series">{shortLicenseType.replace(" Quota", "")}</span></>
                ) : (
                  <>+ <span className="marketplace-license-series">{shortLicenseType.replace(" Quota", "")}</span>{" "}{is2copListing ? tr("Beer & Wine License","Licencia de cerveza y vino") : isSfsListing ? "Full-Liquor License" : "Quota License"}</>
                )}
              </span>
            </h1>
            <p className="marketplace-listing-price">{partnerCapital || config.packagePrice}</p>
            <div className="featured-business-package-alert">
              {!isSfsListing && (
                <span className="featured-business-package-badge">
                  {is2copListing
                    ? tr("Business + 2COP License", "Negocio + licencia 2COP")
                    : isSeparateQuotaOffer
                      ? tr("Business Asking Price", "Precio de venta del negocio")
                      : tr("Business Purchase Required", "Compra del negocio requerida")}
                </span>
              )}
              <span>
{partnerCapital ? <>{tr("Minimum liquid cash investment capital sought", "Capital de inversión líquido mínimo requerido")} · <strong>{tr("Silent investor or active operating partner", "Inversor pasivo o socio operador activo")}</strong></> : quotaPreview ? <strong>{tr("License included in package price","Licencia incluida en el precio")}</strong> : isUnknownLicense ? (
                  <>Liquor license included with business · <strong>Exact license type not yet specified</strong></>
                ) : is2copListing ? (
                  <>{tr("Beer-and-wine privileges only", "Solo cerveza y vino")} · <strong>{tr("No separate quota-license value", "Sin valor separado de licencia de cupo")}</strong></>
                ) : isSfsListing ? (
                  <>{tr("Business asking price", "Precio de venta del negocio")} · <strong>{config.approvalPreview && config.previewLicenseNote ? config.previewLicenseNote : tr("4COP SFS / SRX full-liquor license included", "Licencia completa de bebidas alcohólicas 4COP SFS / SRX incluida")}</strong></>
                ) : isQuotaLeaseOnly ? (
                  <><strong>{quotaLeaseSummary}</strong></>
                ) : isSeparateQuotaOffer && usesFllmMedian ? (
                  <>{tr("FLLM", "FLLM")} {countyShort} {tr("median disclosed 4COP ask", "mediana de precios publicados 4COP")} {quotaMarketReference} · <strong>{separateLicenseOfferSummary}</strong></>
                ) : isSeparateQuotaOffer ? (
                  <><strong>{separateLicenseOfferSummary}</strong></>
                ) : usesFllmMedian ? (
                  <>{tr("FLLM", "FLLM")} {countyShort} {tr("median disclosed 4COP ask", "mediana de precios publicados 4COP")} {quotaMarketReference} · <strong>{tr("License not offered separately", "La licencia no se ofrece por separado")}</strong></>
                ) : (
                  includedOnly ? <strong>{tr("4COP quota license included with the business only", "Licencia 4COP incluida solo con el negocio")}</strong> : <>{tr("Included", "Incluida")} {shortLicenseType} {tr("allocated value", "valor asignado")} {config.askingPrice} · <strong>{tr("License not offered separately", "La licencia no se ofrece por separado")}</strong></>
                )}
              </span>
            </div>
            <div className="marketplace-listing-availability">
              <span className="availability-pill" title={statusLabel}>
                <span className="availability-dot" aria-hidden="true" />
                {config.approvalPreview ? tr("Preview", "Vista previa") : east ? local("売出中","在售") : tr("Available", "Disponible")}
              </span>
              <span className="marketplace-listing-hero-reference">
                {tr("Listing", "Anuncio")} {config.listingReference}
              </span>
              {!config.approvalPreview ? <ListingViewCount listingRef={config.listingReference} locale={isSpanish?"es":"en"} /> : null}
              <span className="marketplace-listing-broker-badge">
                {partnerCapital ? tr("Owner Direct · Partner Sought", "Propietario directo · Se busca socio") : config.sellerDirect ? tr("Seller Direct · Business Sale", "Venta directa · Venta de negocio") : tr("Featured · Third-Party Broker", "Destacado · Corredor externo")}
              </span>
            </div>
            <p className="marketplace-listing-summary">{config.heroSummary}</p>
            <div className="marketplace-listing-actions">
{beerWinePreview || directSfsSeller ? <BrokerContactLink listingReference={config.listingReference} label={partnerCapital ? tr("Inquire About the Partnership", "Solicitar información sobre la asociación") : tr("Inquire About This Business Package", "Solicitar información sobre este negocio")} /> : directQuota || brokerEmailForm ? <BrokerContactLink listingReference={config.listingReference} label={`${tr("Contact","Contactar a")} ${config.broker.name}`} /> : quotaPreview ? <a className="marketplace-listing-primary" href={`mailto:${config.broker.email}`}>{tr("Contact","Contactar a")} {config.broker.name}</a> : config.approvalPreview && config.sellerDirect ? (
                <a className="marketplace-listing-primary" href={phoneHref(config.broker.phone)} aria-label={`Call seller ${config.broker.name} at ${config.broker.phone}`}>Call Seller · {config.broker.phone}</a>
              ) : (
                <Link className="marketplace-listing-primary" href={inquiryHref} aria-label={`Inquire about the ${config.county} business and ${shortLicenseType} offer`}>
                  {isSeparateQuotaOffer
                    ? tr("Inquire About Business or License", "Solicitar información sobre el negocio o la licencia")
                    : tr("Inquire About This Business Package", "Solicitar información sobre este negocio")}
                </Link>
              )}
              <Link
                className="marketplace-listing-secondary"
                href={isNonQuotaBusiness || isUnknownLicense ? "#license-details" : config.countyHref}
              >
                {isNonQuotaBusiness || isUnknownLicense
                  ? tr("View License Details", "Ver detalles de la licencia")
                  : <>{tr("View", "Ver mercado de licencias de")} {countyShort}</>}
              </Link>
            </div>
            {ndaLink}
          </div>

          <div
            className="marketplace-listing-map"
            aria-label={`${config.county} map`}
          >
            <FloridaCountyMap county={config.county} enlarged />
            <strong>{countyLabel}</strong>
            <span>{config.countyCities}</span>
          </div>
        </div>
      </section>

      <section id="license-details" className="marketplace-listing-body">
        <div className="marketplace-listing-shell">
          <div className="marketplace-listing-grid">
            <article className="marketplace-listing-main">
              <div className="marketplace-listing-heading">
                <span>{tr("Specific License Details", "Detalles específicos de la licencia")}</span>
                <h2>
                  {isUnknownLicense ? (
<>{quotaPreview ? tr("Quota Liquor License","Licencia de licor de cupo limitado") : "Liquor License Included"} {tr("in", "en")} {config.county}</>
                  ) : (
                    <>
                      <span className="marketplace-license-series">
                        {shortLicenseType.replace(" Quota", "")}
                      </span>{" "}
                      {is2copListing ? tr("Beer & Wine License", "Licencia de cerveza y vino") : isSfsListing ? tr("Full-Liquor License", "Licencia completa de bebidas alcohólicas") : tr("Quota", "Cupo")} {tr("in", "en")} {countyLabel}
                    </>
                  )}
                </h2>
              </div>

              <div
                className="marketplace-listing-facts"
                aria-label={tr("Specific license details", "Detalles específicos de la licencia")}
              >
{quotaPreview ? <>
{[[tr("License type","Tipo de licencia"),tr("Quota","Cupo limitado")],[tr("County","Condado"),countyShort],[tr("License series","Serie"),tr("Pending confirmation","Por confirmar")],[tr("License price","Precio de licencia"),tr("Included","Incluida")]].map(([label,value])=><div key={label} className="marketplace-listing-education-card marketplace-listing-license-type-card"><span>{label}</span><strong>{value}</strong></div>)}
</> : isNonQuotaBusiness || isUnknownLicense ? (
                  <>
                    {isUnknownLicense ? (
                      <>
                        <div className="marketplace-listing-education-card marketplace-listing-license-type-card">
                          <span>Liquor License</span>
                          <strong>Included With Business</strong>
                          <small>Exact Florida alcoholic-beverage license classification has not yet been specified.</small>
                        </div>
                        <div className="marketplace-listing-education-card marketplace-listing-license-type-card">
                          <span>License Classification</span>
                          <strong>To Be Confirmed</strong>
                          <small>The broker will review and approve the final listing information before publication.</small>
                        </div>
                      </>
                    ) : null}
                    <div className="marketplace-listing-education-card marketplace-listing-license-type-card">
                      <span>{tr("Liquor License Type", "Tipo de licencia de bebidas alcohólicas")}</span>
                      <strong>{is2copListing ? tr("2COP Beer & Wine", "2COP Cerveza y Vino") : shortLicenseType}</strong>
                      {isSfsListing ? (
                        <>
                          <span
                            id="sfs-license-type-tooltip"
                            className="marketplace-listing-license-type-tooltip"
                            role="tooltip"
                          >
                            <span>{tr("Series: 4COP (Consumption on Premises)", "Serie: 4COP (consumo en el local)")}</span>
                            <span>{tr("Status: SFS / SRX", "Estado: SFS / SRX")}</span>
                          </span>
                          <Link
                            className="marketplace-listing-education-link"
                            href="/license-types/4cop-sfs-restaurant"
                            aria-label="Learn about 4COP SFS / SRX full-liquor licenses"
                            aria-describedby="sfs-license-type-tooltip"
                          >
                            <span>{tr("Learn more →", "Más información →")}</span>
                          </Link>
                        </>
                      ) : null}
                    </div>
                    <div className="marketplace-listing-education-card marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("License Classification", "Clasificación de la licencia")}</span>
                      <strong>{is2copListing ? tr("Non-quota", "Sin cupo") : tr("Location-specific", "Vinculada al local")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {is2copListing
                          ? tr(
                              "A 2COP beer-and-wine license is a non-quota license series and is not a separately transferable county quota-license asset.",
                              "Una licencia 2COP de cerveza y vino es una serie sin cupo y no es un activo de licencia de cupo del condado transferible por separado.",
                            )
                          : tr(
                              "This 4COP SFS / SRX license is tied to the approved business location and qualifying restaurant operation. It is not a separately transferable county quota-license asset.",
                              "Esta licencia 4COP SFS / SRX está vinculada a la ubicación comercial aprobada y a la operación de restaurante que cumple los requisitos. No es un activo de licencia de cupo del condado transferible por separado.",
                            )}
                      </span>
                      {isSfsListing ? (
                        <Link
                          className="marketplace-listing-education-link"
                          href="/license-types/4cop-sfs-restaurant"
                          aria-label="Learn about location-specific 4COP SFS / SRX licenses"
                        >
                          <span>Learn more →</span>
                        </Link>
                      ) : null}
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("License Privileges", "Privilegios de la licencia")}</span>
                      <strong>{is2copListing ? tr("Beer · Wine", "Cerveza · Vino") : tr("Beer · Wine · Spirits", "Cerveza · Vino · Licores")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {is2copListing
                          ? tr(
                              "A 2COP license authorizes the sale of beer and wine within the privileges approved for the licensed premises; it does not authorize distilled spirits.",
                              "Una licencia 2COP autoriza la venta de cerveza y vino dentro de los privilegios aprobados para el local autorizado; no autoriza licores destilados.",
                            )
                          : tr(
                              "This license authorizes beer, wine, and distilled spirits for consumption on the licensed premises and can also authorize qualifying restaurant-prepared wine- and liquor-based drinks for off-premises consumption when sold with food and sealed and packaged as required by Florida law. It does not authorize ordinary package-store sales of manufacturer-sealed bottles of distilled spirits.",
                              "Esta licencia autoriza cerveza, vino y licores destilados para consumo en el local autorizado y también puede autorizar bebidas de vino o licor preparadas por el restaurante para consumo fuera del local cuando se venden con alimentos y se sellan y empacan según la ley de Florida. No autoriza ventas ordinarias de botellas de licores destilados selladas por el fabricante.",
                            )}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("License Basis", "Base de la licencia")}</span>
                      <strong>{is2copListing ? tr("Non-quota license series", "Serie de licencia sin cupo") : tr("Qualifying restaurant + premises", "Restaurante y local que califican")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {is2copListing
                          ? tr(
                              "The license is issued under a non-quota license series and depends on the licensed premises and continuing compliance with applicable DBPR requirements.",
                              "La licencia se emite bajo una serie sin cupo y depende del local autorizado y del cumplimiento continuo de los requisitos aplicables del DBPR.",
                            )
                          : tr(
                              "This license depends on both the restaurant's qualifying food-service operation and the approved licensed premises. If the business or premises no longer meet the applicable requirements, the license status may be affected.",
                              "Esta licencia depende tanto de la operación de servicio de alimentos del restaurante que cumple los requisitos como del local autorizado aprobado. Si el negocio o el local dejan de cumplir los requisitos aplicables, el estado de la licencia puede verse afectado.",
                            )}
                      </span>
                    </div>
                  </>
                ) : (
                  <>

                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("License Type", "Tipo de licencia")}</span>
                      <strong>{shortLicenseType}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("A Florida 4COP quota license is a county-limited transferable full-liquor license, subject to DBPR/ABT approval and applicable premises requirements.", "Una licencia de cupo 4COP de Florida es una licencia transferible de bebidas alcohólicas completas limitada por condado, sujeta a aprobación de DBPR/ABT y a los requisitos aplicables del local.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("License Privileges", "Privilegios de la licencia")}</span>
                      <strong>{tr("Beer · Wine · Spirits", "Cerveza · Vino · Licores")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("Full-liquor quota privileges include beer, wine and distilled spirits within the approved 4COP series and premises.", "Los privilegios de una licencia de cupo de bebidas alcohólicas completas incluyen cerveza, vino y licores destilados dentro de la serie 4COP y el local aprobados.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("Permitted Use", "Uso permitido")}</span>
                      <strong>{tr("On- & Off-Premises", "Dentro y fuera del local")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("A 4COP quota license can support on-premises consumption and package sales for off-premises consumption within its approved privileges.", "Una licencia 4COP de cupo puede permitir consumo en el local y ventas en paquete para consumo fuera del local dentro de sus privilegios aprobados.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <span>{tr("Transferability", "Transferibilidad")}</span>
                      <strong>{tr("Within Same County", "Dentro del mismo condado")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr(`Quota licenses are county-specific. A ${config.county} quota license generally remains within ${config.county}, subject to DBPR/ABT transfer and location approval.`, `Las licencias de cupo son específicas por condado. Una licencia de cupo de ${config.county} generalmente permanece dentro de ${config.county}, sujeta a la aprobación de transferencia y ubicación de DBPR/ABT.`)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {!isNonQuotaBusiness && !isUnknownLicense ? (
                <section
                  className="marketplace-listing-highlights quota-license-highlights"
                  aria-labelledby="quota-license-highlights-heading"
                >
                  <h3 id="quota-license-highlights-heading">{tr("License Highlights", "Características de la licencia")}</h3>
                  <div className="marketplace-listing-highlight-grid">
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M11 42h13V18H11zM15 18V8h5v10M11 26h13M29 25h12l-2 9a5 5 0 0 1-4 3.5A5 5 0 0 1 31 34zM35 37.5V42M30 42h10" />
                      </svg>
                      <strong>{tr("Full-liquor", "Bebidas alcohólicas")}<br />{tr("license", "licencia completa")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("Full-liquor quota privileges include beer, wine and distilled spirits, subject to the approved series, premises and DBPR/ABT requirements.", "Los privilegios de una licencia de cupo de bebidas alcohólicas completas incluyen cerveza, vino y licores destilados, sujetos a la serie aprobada, el local y los requisitos de DBPR/ABT.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M8 18h32l-4-9H12zM11 18v22h26V18M17 40V27h14v13M9 18c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0" />
                      </svg>
                      <strong>{tr("On- or", "Dentro o")}<br />{tr("off-premises use", "fuera del local")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("In the 4COP series, a quota license can authorize on-premises consumption and package sales for off-premises consumption within its approved privileges.", "En la serie 4COP, una licencia de cupo puede autorizar consumo en el local y ventas en paquete para consumo fuera del local dentro de sus privilegios aprobados.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M15 9h18v33H10V9h5M18 6h12v7H18zM16 21l3 3 6-7M16 31l3 3 6-7M29 21h5M29 31h5" />
                      </svg>
                      <strong>{tr("Generally no SFS", "Generalmente sin SFS")}<br />{tr("food-sales percentage", "porcentaje de ventas de alimentos")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr("A transferable quota license is different from a qualification-based 4COP SFS / SRX restaurant license. The statewide SFS food-and-nonalcoholic revenue percentage generally does not govern a quota 4COP license.", "Una licencia de cupo transferible es diferente de una licencia de restaurante 4COP SFS / SRX basada en requisitos. El porcentaje estatal de ingresos de alimentos y bebidas no alcohólicas de SFS generalmente no rige una licencia 4COP de cupo.")}
                      </span>
                    </div>
                    <div className="marketplace-listing-tooltip-card" tabIndex={0}>
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="14" r="7" />
                        <circle cx="10" cy="22" r="5" />
                        <circle cx="38" cy="22" r="5" />
                        <path d="M13 42v-6c0-7 5-12 11-12s11 5 11 12v6zM2 42v-5c0-5 4-9 9-9 2 0 4 1 6 2M46 42v-5c0-5-4-9-9-9-2 0-4 1-6 2" />
                      </svg>
                      <strong>{tr("Limited", "Limitada")} {countyShort}<br />{tr("County quota supply", "Oferta de cupos del condado")}</strong>
                      <span className="marketplace-listing-card-tooltip" role="tooltip">
                        {tr(`Florida quota-license supply is county-specific and limited by the statutory quota system. A ${config.county} license generally remains a ${config.county} asset, subject to DBPR/ABT transfer and location approval.`, `La oferta de licencias de cupo de Florida es específica por condado y está limitada por el sistema legal de cupos. Una licencia de ${config.county} generalmente permanece como un activo de ${config.county}, sujeta a la aprobación de transferencia y ubicación de DBPR/ABT.`)}
                      </span>
                    </div>
                  </div>
                </section>
              ) : null}

              {isNonQuotaBusiness && !isUnknownLicense ? (
                              <section
                                className="marketplace-listing-highlights"
                                aria-labelledby="license-highlights-heading"
                              >
                                  <h3 id="license-highlights-heading">{tr("License Highlights", "Características de la licencia")}</h3>
                                  <div className="marketplace-listing-highlight-grid">
                                    <div
                                      className={isSfsListing ? "marketplace-listing-education-card marketplace-listing-tooltip-card" : !isNonQuotaBusiness ? "marketplace-listing-tooltip-card" : undefined}
                                      tabIndex={isSfsListing || !isNonQuotaBusiness ? 0 : undefined}
                                    >
                                      <svg viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M11 42h13V18H11zM15 18V8h5v10M11 26h13M29 25h12l-2 9a5 5 0 0 1-4 3.5A5 5 0 0 1 31 34zM35 37.5V42M30 42h10" />
                                      </svg>
                                      <strong>
                                        {is2copListing ? tr("Beer & wine", "Cerveza y vino") : tr("Full-liquor", "Bebidas alcohólicas")}
                                        <br />
                                        {is2copListing ? tr("license", "licencia") : tr("license", "licencia completa")}
                                      </strong>
                                      {!isNonQuotaBusiness ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("Full-liquor quota privileges include beer, wine and distilled spirits, subject to the approved series, premises and DBPR/ABT requirements.", "Los privilegios de una licencia de cupo de bebidas alcohólicas completas incluyen cerveza, vino y licores destilados, sujetos a la serie aprobada, el local y los requisitos de DBPR/ABT.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("A 4COP SFS / SRX license authorizes beer, wine and distilled spirits for consumption on the licensed premises and can also support qualifying sealed alcohol-to-go sales with food under current Florida law, subject to the restaurant maintaining the applicable SFS / SRX qualification and DBPR approval.", "Una licencia 4COP SFS / SRX autoriza cerveza, vino y licores destilados para consumo en el local autorizado y también puede permitir ventas calificadas de alcohol sellado para llevar con alimentos conforme a la ley vigente de Florida, sujeta a que el restaurante mantenga la calificación SFS / SRX aplicable y la aprobación del DBPR.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <Link
                                          className="marketplace-listing-education-link"
                                          href="/license-types/4cop-sfs-restaurant"
                                          aria-label="Learn about the 4COP SFS / SRX full-liquor license"
                                        >
                                          <span>Learn more →</span>
                                        </Link>
                                      ) : null}
                                    </div>
                                    <div
                                      className={isSfsListing ? "marketplace-listing-education-card marketplace-listing-tooltip-card" : !isNonQuotaBusiness ? "marketplace-listing-tooltip-card" : undefined}
                                      tabIndex={isSfsListing || !isNonQuotaBusiness ? 0 : undefined}
                                    >
                                      <svg viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M8 18h32l-4-9H12zM11 18v22h26V18M17 40V27h14v13M9 18c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0" />
                                      </svg>
                                      <strong>
                                        {is2copListing ? tr("On-premises", "Consumo en el local") : isSfsListing ? tr("On-premises +", "En el local +") : tr("On- or", "Dentro o")}
                                        <br />
                                        {is2copListing ? tr("beer & wine", "cerveza y vino") : isSfsListing ? tr("sealed drinks to go", "bebidas selladas para llevar") : tr("off-premises use", "fuera del local")}
                                      </strong>
                                      {!isNonQuotaBusiness ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("In the 4COP series, a quota license can authorize on-premises consumption and package sales for off-premises consumption within its approved privileges. A 3PS series is used for package sales.", "En la serie 4COP, una licencia de cupo puede autorizar consumo en el local y ventas en paquete para consumo fuera del local dentro de sus privilegios aprobados. La serie 3PS se utiliza para ventas en paquete.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("A qualifying 4COP SFS / SRX restaurant may serve beer, wine and spirits on premises and may also sell or deliver restaurant-prepared wine- or liquor-based drinks for off-premises consumption when the order includes food and the drink is securely sealed, placed in tamper-evident outer packaging and accompanied by the required dated receipt. This authority does not permit ordinary package-store sales of manufacturer-sealed bottles of distilled spirits.", "Un restaurante que califica con licencia 4COP SFS / SRX puede servir cerveza, vino y licores en el local y también puede vender o entregar bebidas de vino o licor preparadas por el restaurante para consumo fuera del local cuando el pedido incluye alimentos y la bebida está debidamente sellada, colocada en un empaque exterior con evidencia de manipulación y acompañada del recibo fechado requerido. Esta autorización no permite ventas ordinarias de botellas de licores destilados selladas por el fabricante.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <Link
                                          className="marketplace-listing-education-link"
                                          href="/florida-liquor-license-news/florida-cocktails-to-go-sb-148-current-law"
                                          aria-label="Learn about Florida cocktails-to-go rules for 4COP SFS / SRX restaurants"
                                        >
                                          <span>Learn more →</span>
                                        </Link>
                                      ) : null}
                                    </div>
                                    <div
                                      className={isSfsListing ? "marketplace-listing-education-card marketplace-listing-tooltip-card" : !isNonQuotaBusiness ? "marketplace-listing-tooltip-card" : undefined}
                                      tabIndex={isSfsListing || !isNonQuotaBusiness ? 0 : undefined}
                                    >
                                      <svg viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M15 9h18v33H10V9h5M18 6h12v7H18zM16 21l3 3 6-7M16 31l3 3 6-7M29 21h5M29 31h5" />
                                      </svg>
                                      <strong>
                                        {is2copListing ? tr("Beer & wine", "Cerveza y vino") : isSfsListing ? tr("51% food / nonalcoholic", "51% alimentos / sin alcohol") : tr("Generally no SFS", "Generalmente sin SFS")}
                                        <br />
                                        {is2copListing ? tr("without spirits", "sin bebidas destiladas") : isSfsListing ? tr("revenue requirement", "requisito de ingresos") : tr("food-sales percentage", "porcentaje de ventas de alimentos")}
                                      </strong>
                                      {!isNonQuotaBusiness ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("A transferable quota license is different from a qualification-based 4COP SFS / SRX restaurant license. The statewide SFS food-and-nonalcoholic revenue percentage generally does not govern a quota 4COP license.", "Una licencia de cupo transferible es diferente de una licencia de restaurante 4COP SFS / SRX basada en requisitos. El porcentaje estatal de ingresos de alimentos y bebidas no alcohólicas de SFS generalmente no rige una licencia 4COP de cupo.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("For the applicable SFS / SRX restaurant qualification, at least 51% of gross food-and-beverage revenue must come from food and nonalcoholic beverages. Buyers should confirm the current statutory and DBPR requirements for the specific premises.", "Para la calificación de restaurante SFS / SRX aplicable, al menos el 51% de los ingresos brutos de alimentos y bebidas debe provenir de alimentos y bebidas no alcohólicas. Los compradores deben confirmar los requisitos legales y del DBPR vigentes para el local específico.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <Link
                                          className="marketplace-listing-education-link"
                                          href="/florida-liquor-license-news/florida-alcohol-licensing-reform-small-restaurants-sfs"
                                          aria-label="Learn about the 51 percent food and nonalcoholic revenue requirement"
                                        >
                                          <span>Learn more →</span>
                                        </Link>
                                      ) : null}
                                    </div>
                                    <div
                                      className={isSfsListing ? "marketplace-listing-education-card marketplace-listing-tooltip-card" : !isNonQuotaBusiness ? "marketplace-listing-tooltip-card" : undefined}
                                      tabIndex={isSfsListing || !isNonQuotaBusiness ? 0 : undefined}
                                    >
                                      <svg viewBox="0 0 48 48" aria-hidden="true">
                                        <circle cx="24" cy="14" r="7" />
                                        <circle cx="10" cy="22" r="5" />
                                        <circle cx="38" cy="22" r="5" />
                                        <path d="M13 42v-6c0-7 5-12 11-12s11 5 11 12v6zM2 42v-5c0-5 4-9 9-9 2 0 4 1 6 2M46 42v-5c0-5-4-9-9-9-2 0-4 1-6 2" />
                                      </svg>
                                      <strong>
                                        {is2copListing ? tr("Non-quota", "Sin cupo") : isSfsListing ? tr("Qualification-based", "Basada en requisitos") : `${tr("Limited", "Limitada")} ${countyShort}`}
                                        <br />
                                        {is2copListing ? tr("license series", "serie de licencia") : isSfsListing ? tr("not quota inventory", "no es inventario de cupo") : tr("County quota supply", "Oferta de cupos del condado")}
                                      </strong>
                                      {!isNonQuotaBusiness ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr(`Florida quota-license supply is county-specific and limited by the statutory quota system. A ${config.county} license generally remains a ${config.county} asset, subject to DBPR/ABT transfer and location approval.`, `La oferta de licencias de cupo de Florida es específica por condado y está limitada por el sistema legal de cupos. Una licencia de ${config.county} generalmente permanece como un activo de ${config.county}, sujeta a la aprobación de transferencia y ubicación de DBPR/ABT.`)}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <span className="marketplace-listing-card-tooltip" role="tooltip">
                                          {tr("A 4COP SFS / SRX license is qualification-based rather than quota inventory. It depends on the qualifying restaurant and approved premises and is not a separately transferable county quota-license asset.", "Una licencia 4COP SFS / SRX se basa en requisitos en lugar de ser inventario de cupo. Depende del restaurante que cumple los requisitos y del local aprobado, y no es un activo de licencia de cupo del condado transferible por separado.")}
                                        </span>
                                      ) : null}
                                      {isSfsListing ? (
                                        <Link
                                          className="marketplace-listing-education-link"
                                          href="/license-types/4cop-quota#license-comparison-title"
                                          aria-label="Compare qualification-based 4COP SFS / SRX licenses with transferable quota licenses"
                                        >
                                          <span>Learn more →</span>
                                        </Link>
                                      ) : null}
                                    </div>
                                  </div>
                                </section>
                
                
              ) : null}

              {hasFinancingDisclosure && isNonQuotaBusiness ? (
                <section
                  className="featured-business-financing"
                  aria-labelledby="featured-business-financing-heading"
                >
                  <h3 id="featured-business-financing-heading">
                    Purchase Financing
                  </h3>
                  <div className="featured-business-financing-grid">
                    {config.sellerFinancing ? (
                      <article className="featured-business-financing-card">
                        <span>Seller Financing Terms</span>
                        <strong>Seller Financing Available</strong>
                        <p>
                          {config.sellerFinancing.advertisedRate
                            ? `${config.sellerFinancing.advertisedRate} advertised rate · `
                            : ""}
                          {config.sellerFinancing.termsSummary}
                        </p>
                        <small>
                          Availability, final terms, documentation, and buyer
                          qualification require direct seller{config.sellerDirect ? "" : " and broker"} confirmation.
                        </small>
                      </article>
                    ) : null}
                    {config.sbaFinancing ? (
                      <article className="featured-business-financing-card">
                        <span>
                          {config.sbaFinancing.status === "lender-reviewed"
                            ? "Lender-Reviewed"
                            : "SBA Financing Information"}
                        </span>
                        <strong>SBA Financing May Be Available</strong>
                        <p>{config.sbaFinancing.termsSummary}</p>
                        <small>
                          SBA eligibility and all credit, underwriting,
                          collateral, and approval decisions belong to the
                          participating lender and, where applicable, the SBA.
                        </small>
                      </article>
                    ) : null}
                  </div>
                </section>
              ) : null}

              <div className="marketplace-listing-note">
                <strong>{partnerCapital ? tr("Direct-owner disclosure", "Información del propietario directo") : config.sellerDirect ? tr("Direct seller disclosure", "Divulgación de venta directa") : tr("Third-party broker disclosure", "Divulgación sobre corredor externo")}</strong>
                {partnerCapital ? <p>{tr("This partnership opportunity is offered directly by the principal. Florida Liquor License Market provides advertising only. All inquiries, availability, participation terms and licensing confirmation are handled directly by the owner.", "Esta oportunidad de asociación es ofrecida directamente por el propietario. Florida Liquor License Market solo proporciona publicidad. Las consultas, disponibilidad, condiciones de participación y confirmación de licencia se gestionan directamente con el propietario.")}</p> : config.sellerDirect ? <p>{tr(`This business is offered directly by ${config.broker.name}. Florida Liquor License Market provides marketplace exposure and is not acting as the seller’s broker or transaction representative. Availability, package terms, license status and transfer requirements should be confirmed directly with the seller.`, `Este negocio es ofrecido directamente por ${config.broker.name}. Florida Liquor License Market proporciona exposición en el mercado y no actúa como corredor ni representante de la vendedora. La disponibilidad, los términos del paquete, el estado de la licencia y los requisitos de cambio de titularidad deben confirmarse directamente con la vendedora.`)}</p> : <p>
                  {tr("This featured listing is represented by", "Este anuncio destacado está representado por")} {config.broker.name} {tr("of", "de")}{" "}
                  <a
                    className={`featured-business-disclosure-link${isWeSellRestaurantsBroker ? " we-sell-restaurants-disclosure-link" : ""}`}
                    href={config.singleExternalLinks ? config.broker.website : (isWeSellRestaurantsBroker ? config.broker.website : config.broker.listingUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {config.broker.brokerage}
                  </a>
                  . {tr("Florida Liquor License Market is providing marketplace exposure and is not acting as the seller’s broker or transaction representative. Availability, package terms, license status, transferability, and all transaction information should be confirmed directly with the listing broker.", "Florida Liquor License Market proporciona exposición en el mercado y no actúa como corredor del vendedor ni como representante de la transacción. La disponibilidad, los términos del paquete, el estado y la transferibilidad de la licencia y toda la información de la transacción deben confirmarse directamente con el corredor del anuncio.")}
                </p>}
              </div>

              <section className="marketplace-listing-section">
                <h2>{partnerCapital ? tr("About This Partnership Opportunity & License", "Acerca de esta oportunidad de asociación y licencia") : tr("About This Business & License Listing", "Acerca de este anuncio de negocio y licencia")}</h2>
                <p>
                  <strong className={!is2copListing && !isSfsListing ? "featured-business-sfs-lead" : undefined}>{is2copListing ? tr("Business & 2COP Beer & Wine License:", "Negocio y licencia 2COP de cerveza y vino:") : isSfsListing ? tr("Business & 4COP SFS / SRX Full-Liquor License:", "Negocio y licencia completa de bebidas alcohólicas 4COP SFS / SRX:") : tr("Business purchase required:", "Compra del negocio requerida:")}</strong>{is2copListing ? tr(" the seller offers the 2COP beer-and-wine license with the operating ", " la vendedora ofrece la licencia 2COP de cerveza y vino junto con el ") : isSfsListing ? tr(" the license is tied to the qualifying restaurant operation and licensed premises associated with the ", " la licencia está vinculada a la operación del restaurante que cumple los requisitos y al local autorizado asociado con el ") : isQuotaLeaseOnly ? tr(" the operating business is offered for sale and a 4COP Quota license is available via lease for the associated ", " el negocio operativo se ofrece a la venta y una licencia 4COP de cupo está disponible mediante arrendamiento para el negocio asociado ") : isSeparateQuotaOffer ? tr(" the operating business is offered for sale, and the 4COP Quota license is also offered separately for the associated ", " el negocio operativo se ofrece a la venta y la licencia 4COP de cupo también se ofrece por separado para el negocio asociado ") : tr(" the license is being offered only in connection with the acquisition of the associated ", " la licencia se ofrece únicamente junto con la adquisición del negocio asociado ")}
                  {config.businessLabelLinkUrl && !config.singleExternalLinks ? (
                    <a
                      className={`featured-business-label-link featured-business-label-link--body${config.businessLabelBodyBold ? " featured-business-label-link--body-bold" : ""}`}
                      href={config.businessLabelLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {config.businessLabel}
                    </a>
                  ) : (
                    config.businessLabel
                  )}
                  {east?"。":". "} {is2copListing ? tr("License status and any ownership-change requirements must be verified with DBPR; the license is not priced as a separate quota asset.", "El estado de la licencia y cualquier requisito de cambio de titularidad deben verificarse con el DBPR; la licencia no tiene un precio separado como activo de cupo.") : isSfsListing
                    ? tr("It is not an independently transferable quota license.", "No es una licencia de cupo transferible de forma independiente.")
                    : isQuotaLeaseOnly
                      ? tr("The 4COP Quota license itself is not being offered for sale; it is available via lease.", "La licencia 4COP de cupo no se ofrece a la venta; está disponible mediante arrendamiento.")
                      : isSeparateQuotaOffer
                        ? tr("The 4COP Quota license is offered separately, with seller financing available subject to seller-approved terms.", "La licencia 4COP de cupo se ofrece por separado, con financiamiento del vendedor disponible sujeto a los términos aprobados por el vendedor.")
                        : (quotaPreview || directQuota) ? tr("The license is included in the sale.","La licencia está incluida en la venta.") : "The liquor license is not currently offered as a standalone sale."}
                </p>
                
                {directQuota && isSpanish ? <p>El titular de una licencia <Link href="/license-types/4cop-quota">4COP de cupo</Link> puede solicitar el cambio a la serie <Link href="/license-types/3ps-package-store">3PS de cupo</Link> para vender bebidas alcohólicas en envases cerrados exclusivamente para consumo fuera del local. El cambio requiere la aprobación del DBPR y el cumplimiento de los requisitos del solicitante, del local y de zonificación.</p> : quotaPreview ? null : !isNonQuotaBusiness ? <p>
                  A Florida quota license may generally be changed between the{" "}
                  <Link
                    className="featured-business-license-type-link featured-business-license-type-link--4cop"
                    href="/license-types/4cop-quota"
                  >
                    4COP Quota
                  </Link>{" "}
                  series and the{" "}
                  <Link
                    className="featured-business-license-type-link featured-business-license-type-link--3ps"
                    href="/license-types/3ps-package-store"
                  >
                    3PS Quota
                  </Link>{" "}
                  series through a DBPR-approved change of license series,
                  subject to applicable premises, zoning, applicant, and
                  regulatory requirements.
                </p> : is2copListing ? <p>{east ? <><Link href="/license-types/2cop-beer-wine">{tr("2COP Beer & Wine","")}</Link>{local("はフロリダ州の割当制対象外の免許です。蒸留酒は扱えません。免許記録、認可店舗、買主資格と手続きはDBPRにご確認ください。","是佛罗里达州的非配额许可证，不允许销售烈酒。请向 DBPR 核实许可记录、核准场所、买方资格及交易要求。")}</> : isSpanish ? <>La <Link href="/license-types/2cop-beer-wine">licencia 2COP de cerveza y vino</Link> de Florida es una serie sin cupo para cerveza y vino. No autoriza bebidas destiladas. Confirme el registro de la licencia, el local autorizado, los requisitos del comprador y los requisitos de la transacción con el DBPR.</> : <>Florida&apos;s <Link href="/license-types/2cop-beer-wine">2COP beer-and-wine license</Link> is a non-quota series for beer and wine privileges. It does not authorize spirits. Confirm the license record, licensed premises, buyer qualifications, and transaction requirements with DBPR.</>}</p> : <p>
                  {isSpanish ? (<>Una licencia completa de bebidas alcohólicas <Link className="featured-business-sfs-classification" href="/license-types/4cop-sfs-restaurant">4COP SFS / SRX</Link> se emite para un restaurante que cumple los requisitos y permanece vinculada a la operación de servicio de alimentos que cumple los requisitos, el local aprobado, la aprobación de cambios de propiedad o entidad y el cumplimiento continuo de los requisitos aplicables del DBPR, incluida la prueba de ventas de alimentos y bebidas no alcohólicas.</>) : (<>A <Link className="featured-business-sfs-classification" href="/license-types/4cop-sfs-restaurant">4COP SFS / SRX</Link> full-liquor license is issued to a qualifying restaurant and remains dependent on the qualifying food-service operation, approved premises, ownership or entity-change approval, and continuing compliance with applicable DBPR requirements, including the food-and-nonalcoholic-beverage sales test.</>)}
                </p>}

                {isSfsListing ? (
                  <p>
                    {isSpanish ? (
                      <>La ley vigente de Florida también permite a un restaurante 4COP SFS / SRX que cumple los requisitos vender o entregar ciertas bebidas de vino o licor preparadas por el restaurante para consumo fuera del local cuando se venden con alimentos y se cumplen los requisitos de sellado, empaque y recibo. Esta autorización no convierte la licencia en una licencia de tienda de licores ni permite, bajo esta disposición, la venta de botellas de licores destilados selladas por el fabricante. <Link href="/florida-liquor-license-news/florida-cocktails-to-go-sb-148-current-law">Ver las reglas de bebidas para llevar de Florida →</Link></>
                    ) : (
                      <>Current Florida law also allows a qualifying 4COP SFS / SRX restaurant to sell or deliver certain restaurant-prepared wine- or liquor-based drinks for off-premises consumption when sold with food and the statutory sealing, packaging and receipt requirements are satisfied. This authority does not turn the license into a package-store license or authorize manufacturer-sealed bottles of distilled spirits under the SFS provision. <Link href="/florida-liquor-license-news/florida-cocktails-to-go-sb-148-current-law">Read FLLM&apos;s Florida cocktails-to-go guide →</Link></>
                    )}
                  </p>
                ) : null}

                {isSfsListing && config.annualLicenseFee ? (
                  <p className="featured-business-renewal-fee">
                    <strong className="featured-business-sfs-lead">
                      {tr("Annual State License Fee:", "Tarifa estatal anual de la licencia:")}
                    </strong>{" "}
                    {tr("The current annual DBPR/DABT fee for a 4COP SFS / SRX license in", "La tarifa anual vigente de DBPR/DABT para una licencia 4COP SFS / SRX en")}{" "}
                    {config.county} {tr("is", "es")} <strong>{config.annualLicenseFee}</strong>.{" "}
                    {tr("Fees may change and should be confirmed with the Florida Division of Alcoholic Beverages and Tobacco.", "Las tarifas pueden cambiar y deben confirmarse con la División de Bebidas Alcohólicas y Tabaco de Florida.")}{" "}
                    <Link className="featured-business-fee-link" href="/resources/license-fees">
                      {tr("View FLLM License Fee Chart →", "Ver la tabla de tarifas de licencias de FLLM →")}
                    </Link>
                  </p>
                ) : null}
              </section>

              <section className="marketplace-listing-section marketplace-listing-seller-details">
                <h2>{partnerCapital ? tr("Partnership Opportunity Details", "Detalles de la oportunidad de asociación") : tr("Business Offering Details", "Detalles de la oferta comercial")}</h2>
                <p>
                  {config.additionalSellerIntroLinkText &&
                  config.additionalSellerIntro.includes(
                    config.additionalSellerIntroLinkText,
                  ) ? (
                    <>
                      {config.additionalSellerIntro.slice(
                        0,
                        config.additionalSellerIntro.indexOf(
                          config.additionalSellerIntroLinkText,
                        ),
                      )}
                      <a
                        className="featured-business-seller-link featured-business-glimmer-link"
                        href={config.broker.listingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {config.additionalSellerIntroLinkText}
                      </a>
                      {config.additionalSellerIntro.slice(
                        config.additionalSellerIntro.indexOf(
                          config.additionalSellerIntroLinkText,
                        ) + config.additionalSellerIntroLinkText.length,
                      )}
                    </>
                  ) : (
                    config.additionalSellerIntro
                  )}
                </p>
                <p>
                  {partnerCapital ? config.packageIncludes : isSeparateQuotaOffer ? (
                    <>
                      {tr("The operating business is offered at", "El negocio operativo se ofrece por")}{" "}
                      {config.singleExternalLinks ? (
                        <strong>{config.packagePrice}</strong>
                      ) : (
                        <a
                          className="package-listing-link"
                          href={config.broker.listingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {config.packagePrice}
                        </a>
                      )}
                      {east?"。":". "} {config.packageIncludes}
                    </>
                  ) : (
                    <>
                      {tr("The total asking price for the", "El precio total solicitado por el")}{" "}
                      {config.packagePriceExternalLink ? (
                        <a
                          className="featured-business-seller-link featured-business-glimmer-link"
                          href={config.broker.listingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {config.packagePricePhrase ?? tr("business and license package is", "paquete de negocio y licencia es")} {config.packagePrice}
                        </a>
                      ) : config.singleExternalLinks ? (
                        <strong>{config.packagePricePhrase ?? tr("business and license package is", "paquete de negocio y licencia es")} {config.packagePrice}</strong>
                      ) : (
                        <a
                          className="package-listing-link"
                          href={config.broker.listingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {config.packagePricePhrase ?? tr("business and license package is", "paquete de negocio y licencia es")} {config.packagePrice}
                        </a>
                      )}
                      {east?"。":". "} {config.packageIncludes}
                    </>
                  )}
                </p>

                {!partnerCapital && !isSeparateQuotaOffer ? (
                  <div className="package-total">
                  <strong>
                    {config.approvalPreview && config.previewLicenseNote ? tr("Business assets", "Activos del negocio") : tr("Business + license package", "Paquete de negocio + licencia")}: {config.packagePrice}.
                  </strong>{" "}
{(quotaPreview || directQuota) ? tr("The quota license is included in the sale of the business.","La venta del negocio incluye la licencia de cupo limitado.") : is2copListing
                    ? beerWinePreview ? tr("FLLM assigns no separate value to the non-quota 2COP beer and wine license. The premises are leased.", "FLLM no asigna un valor independiente a la licencia 2COP de cerveza y vino sin cupo. El local es alquilado.") : tr("The 2COP beer-and-wine license is not a quota license. FLLM assigns it no separate license value. The business asking price excludes the separately advertised real estate and inventory unless the seller confirms otherwise.", "La licencia 2COP de cerveza y vino no es una licencia de cupo. FLLM no le asigna un valor separado. El precio solicitado del negocio excluye el inmueble y el inventario anunciados por separado, salvo confirmación distinta de la vendedora.")
                    : isSfsListing
                    ? config.approvalPreview && config.previewLicenseNote
                      ? tr("A change of ownership is not automatic. A 4COP SFS / SRX liquor license has no independent transferable value and FLLM assigns no separate value to it.", "El cambio de titularidad no es automático. La licencia 4COP SFS / SRX no tiene valor transferible independiente y FLLM no le asigna un valor separado.")
                      : (isSpanish ? `El precio solicitado de ${config.packagePrice} corresponde al paquete del negocio y la licencia completa de bebidas alcohólicas ${shortLicenseType}. Una licencia de bebidas alcohólicas ${shortLicenseType} no tiene valor transferible independiente y FLLM no le asigna un valor separado.` : `The ${config.packagePrice} asking price applies to the business and ${shortLicenseType} full-liquor license package. A ${shortLicenseType} liquor license has no independent transferable value and FLLM assigns no separate value to it.`)
                    : isQuotaLeaseOnly
                    ? tr(
                        `The ${config.packagePrice} asking price applies to the operating business. The ${shortLicenseType} liquor license is available via lease and is not included as a separately purchased license asset.`,
                        `El precio solicitado de ${config.packagePrice} corresponde al negocio operativo. La licencia de cupo ${shortLicenseType} está disponible mediante arrendamiento y no está incluida como un activo de licencia comprado por separado.`,
                      )
                    : isSeparateQuotaOffer && usesFllmMedian
                    ? tr(
                        `The ${config.packagePrice} asking price applies to the operating business. The ${shortLicenseType} liquor license is offered separately with seller financing available. FLLM's current ${config.county} median disclosed asking price for comparable standalone 4COP quota-license inventory is ${quotaMarketReference}; this is market context, not the seller's stated license price or an appraisal.`,
                        `El precio solicitado de ${config.packagePrice} corresponde al negocio operativo. La licencia ${shortLicenseType} se ofrece por separado con financiamiento del vendedor disponible. La mediana actual de precios publicados por FLLM para inventario comparable de licencias 4COP de cupo independientes en ${config.county} es ${quotaMarketReference}; esto es contexto de mercado, no el precio de la licencia indicado por el vendedor ni una tasación.`,
                      )
                    : isSeparateQuotaOffer
                    ? tr(
                        `The ${config.packagePrice} asking price applies to the operating business. The ${shortLicenseType} liquor license is offered separately with seller financing available, subject to seller-approved terms.`,
                        `El precio solicitado de ${config.packagePrice} corresponde al negocio operativo. La licencia ${shortLicenseType} se ofrece por separado con financiamiento del vendedor disponible, sujeto a los términos aprobados por el vendedor.`,
                      )
                    : usesFllmMedian
                    ? tr(
                        `The included ${shortLicenseType} quota license is not being offered separately. For market context, FLLM's current ${config.county} median disclosed asking price for comparable standalone 4COP quota-license inventory is ${quotaMarketReference}. This county median is not an appraisal or an allocated value for the specific license included in this business package.`,
                        `La licencia de cupo ${shortLicenseType} incluida no se ofrece por separado. Como referencia de mercado, la mediana actual de precios publicados por FLLM para inventario comparable de licencias 4COP de cupo independientes en ${config.county} es ${quotaMarketReference}. Esta mediana del condado no es una tasación ni un valor asignado a la licencia específica incluida en este paquete comercial.`,
                      )
                    : includedOnly ? tr("The 4COP quota license is included with the business and is not offered separately.", "La licencia 4COP está incluida con el negocio y no se ofrece por separado.") : `The ${shortLicenseType} liquor license is displayed on FLLM at ${config.askingPrice}. Purchase of the associated business is required, and the license is not currently being offered separately.`}
                  </div>
                ) : null}

                <h3>{tr("Business Details", "Detalles del negocio")}</h3>
                <div
                  className="package-business-grid"
                  aria-label={tr("Business details and definitions", "Detalles y definiciones del negocio")}
                >
                  {standardizedBusinessMetrics.map((metric, index) => {
                    const tooltipId = `${config.listingReference.toLowerCase()}-metric-${index}`;
                    const tooltipDescription = east ? (index===0?local("経費を差し引く前の売上総額です。","扣除经营开支前的销售总额。"):index===1?local("SDEはオーナー1人分の報酬や一時費用などを調整した利益の目安です。","SDE 为调整一名业主的薪酬及一次性支出等项目后的收益估算。"):metric.description) : businessMetricTooltipDescription(metric, isSpanish);
                    const metricContent = (
                      <>
                        <span>{east && index<2 ? index===0?local("総売上高","营业总收入"):local("事業主利益（SDE）","卖方可支配收益（SDE）"):metric.label}</span>
                        <strong>{east && index<2 ? local("非公開","未披露"):metric.value}</strong>
                        {tooltipDescription ? (
                          <span
                            id={tooltipId}
                            className="package-business-tooltip"
                            role="tooltip"
                          >
                            {tooltipDescription}
                            {metric.href ? <small>{tr("Click to read the FLLM guide →", "Haga clic para leer la guía de FLLM →")}</small> : null}
                          </span>
                        ) : null}
                      </>
                    );

                    return metric.href ? (
                      <Link
                        key={metric.label}
                        className="package-business-metric package-business-metric--link"
                        href={metric.href}
                        aria-describedby={tooltipDescription ? tooltipId : undefined}
                      >
                        {metricContent}
                      </Link>
                    ) : (
                      <div
                        key={metric.label}
                        className="package-business-metric"
                        aria-describedby={tooltipDescription ? tooltipId : undefined}
                      >
                        {metricContent}
                      </div>
                    );
                  })}
                </div>

                <h3>{config.opportunitiesHeading}</h3>
                <ul>
                  {config.opportunities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {config.transitionText ? <p>{config.transitionText}</p> : null}
                {ndaLink}
                <p className="package-confidential">
                  <strong>{tr("Confidentiality:", "Confidencialidad:")}</strong>{" "}
                  {config.confidentialityText}
                </p>
                {config.sourceDisclosure ? (
                  <p className="package-source-disclosure">
                    {config.sourceDisclosure}
                  </p>
                ) : null}
              </section>

              <section className="marketplace-listing-section">
                <h2>{east? local("パームビーチ郡の市場","棕榈滩县市场概况") : isSpanish ? `Contexto del mercado del ${config.county}` : `${config.county} Market Context`}</h2>
                {!isSpanish && !east ? <p>{countyListingDescription(config.county)}</p> : null}
                <p>{config.countyContext}</p>
                {config.countyPopulation ? (
                  <p>
                    <strong>{tr("Total county population:", "Población total del condado:")}</strong>{" "}
                    {config.countyPopulation} — {tr(`U.S. Census Vintage ${config.countyPopulationEstimateYear ?? "2024"} estimate`, `estimación Vintage ${config.countyPopulationEstimateYear ?? "2024"} del Censo de EE. UU.`)}
                  </p>
                ) : null}
                {!isNonQuotaBusiness ? (
                  <>
                    <p>
                      <Link href={config.countyHref}>
                        View the {config.county} liquor license market →
                      </Link>
                    </p>
                    <p>
                      {is2copListing ? (
                        <Link href="/license-types/2cop-beer-wine">
                          Explore the FLLM 2COP Beer &amp; Wine License Guide →
                        </Link>
                      ) : (
                        <Link href={config.countyValueHref}>
                          Review current {config.county} liquor license values →
                        </Link>
                      )}
                    </p>
                  </>
                ) : null}
              </section>

              {isNonQuotaBusiness ? (
                <section className="marketplace-listing-section">
                  <h2>{is2copListing ? tr("2COP Beer & Wine License Resources", "Recursos sobre la licencia 2COP de cerveza y vino") : tr("4COP SFS / SRX License Resources", "Recursos sobre licencias 4COP SFS / SRX")}</h2>
                  <p>
                    {is2copListing ? tr("Review Florida beer-and-wine licensing and the steps to evaluate a restaurant business acquisition.", "Revise las licencias de cerveza y vino de Florida y los pasos para evaluar la adquisición de un restaurante.") : tr("Review how Florida’s qualification-based 4COP SFS / SRX full-liquor license works, how it differs from a transferable 4COP quota license, and the FLLM resources available for transaction planning.", "Conozca cómo funciona la licencia completa de bebidas alcohólicas 4COP SFS / SRX de Florida basada en requisitos, en qué se diferencia de una licencia de cupo 4COP transferible y qué recursos ofrece FLLM para planificar la transacción.")}
                  </p>
                  <p>
                    <Link href={is2copListing ? "/license-types/2cop-beer-wine" : "/license-types/4cop-sfs-restaurant"}>
                      {is2copListing ? tr("Learn about 2COP beer-and-wine licenses →", "Conozca las licencias 2COP de cerveza y vino →") : tr("Learn about 4COP SFS / SRX full-liquor licenses →", "Conozca las licencias completas de bebidas alcohólicas 4COP SFS / SRX →")}
                    </Link>
                  </p>
                  {!is2copListing ? <p>
                    <Link href="/license-types/4cop-quota#license-comparison-title">
                      {tr("Compare 4COP Quota vs. 4COP SFS / SRX →", "Compare 4COP de cupo con 4COP SFS / SRX →")}
                    </Link>
                  </p> : null}
                  <p>
                    <Link href="/transaction-services">
                      {tr("Explore FLLM Liquor License Transfer Services →", "Explore los servicios de transferencia de licencias de bebidas alcohólicas de FLLM →")}
                    </Link>
                  </p>
                </section>
              ) : null}
            </article>

            <aside
              className={`marketplace-listing-aside marketplace-listing-aside-broker${isNonQuotaBusiness ? " marketplace-listing-aside-sfs" : ""}`}
            >
              <div className="marketplace-listing-action-card">
                <span>{partnerCapital ? tr("Direct Owner", "Propietario directo") : config.sellerDirect ? tr("Direct Seller", "Vendedor directo") : tr("Independent Listing Broker", "Corredor independiente del anuncio")}</span>
                <div className="marketplace-listing-broker-profile">
                  <h2>{config.broker.name}</h2>
                  {config.broker.photo ? (
                    <a
                      className="marketplace-listing-broker-photo"
                      href={config.broker.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${config.broker.name} and ${config.broker.brokerage}`}
                    >
                      <img
                        src={config.broker.photo}
                        alt={`${config.broker.name}, listing broker`}
                        referrerPolicy="no-referrer"
                      />
                    </a>
                  ) : null}
                  <div className="marketplace-listing-broker-contact">
                    {isWeSellRestaurantsBroker ? (
                      <a
                        className="we-sell-restaurants-sidebar-link"
                        href={config.broker.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${config.broker.name}'s ${config.broker.brokerage} broker page`}
                      >
                        <strong>{config.broker.brokerage}</strong>
                      </a>
                    ) : (
                      <strong>{config.broker.brokerage}</strong>
                    )}
                    {config.broker.credential ? (
                      <span className="marketplace-listing-broker-license">
                        {config.broker.credential}
                      </span>
                    ) : null}
                    {config.broker.phone ? <a href={phoneHref(config.broker.phone)}>
                      ☎ {config.broker.phone}
                    </a> : null}
                    {config.broker.email ? <span className="featured-business-email-copy-row">
                      <a href={`mailto:${config.broker.email}`}>
                        {config.broker.email}
                      </a>
                      <FeaturedBrokerEmailCopyButton
                        email={config.broker.email}
                      />
                    </span> : null}
                  </div>
                </div>
                <a
                  className="marketplace-listing-primary featured-business-call-broker-button"
                  href={phoneHref(config.broker.phone)}
                  aria-label={`Call ${partnerCapital ? "owner" : config.sellerDirect ? "seller" : "listing broker"} ${config.broker.name} at ${config.broker.phone}`}
                >
                  <span className="featured-business-call-broker-label">
                    {partnerCapital ? tr("Call Owner", "Llamar al propietario") : config.sellerDirect ? tr("Call Seller", "Llamar al vendedor") : tr("Call Listing Broker", "Llamar al corredor")}
                  </span>
                  <span
                    className="featured-business-call-broker-phone"
                    aria-hidden="true"
                  >
                    {config.broker.phone}
                  </span>
                </a>
                {!partnerCapital ? <a
                  className="marketplace-listing-text-link"
                  href={config.sellerDirect ? config.broker.listingUrl : config.broker.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {config.sellerDirect ? tr("View Original Seller Advertisement →", "Ver el anuncio original de la vendedora →") : tr("Visit Listing Broker Website →", "Visitar el sitio web del corredor →")}
                </a> : null}
                {directSfsSeller ? <a className="marketplace-listing-text-link" href={config.broker.website} target="_blank" rel="noopener noreferrer">{partnerCapital ? (config.partnerVenueWebsite ? tr("Visit The Red Door Restaurant Website →", "Visitar el sitio web de The Red Door Restaurant →") : tr("Visit Owner Website →", "Visitar el sitio web del propietario →")) : tr("Visit Seller Website →", "Visitar el sitio web del vendedor →")}</a> : null}
                {partnerCapital && config.partnerVenueWebsite ? <a className="marketplace-listing-text-link" href={config.partnerVenueWebsite} target="_blank" rel="noopener noreferrer">{tr("Visit Kairos Events & Catering Website →", "Visitar el sitio web de Kairos Events & Catering →")}</a> : null}
                {ndaLink}
                {!config.sellerDirect && config.singleExternalLinks ? (
                  <a
                    className="marketplace-listing-text-link"
                    href={config.broker.listingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {config.sourceListingLinkLabel || tr("View Original Listing →", "Ver anuncio original →")}
                  </a>
                ) : null}
{quotaPreview ? <a className="marketplace-listing-primary" href={`mailto:${config.broker.email}`}>{tr("Email","Escribir a")} {config.broker.name}</a> : <ListingBrokerInquiryForm
                  directBrokerEmail={directQuota || beerWinePreview || brokerEmailForm || directSfsSeller ? config.broker.email : undefined}
                  listingReference={config.listingReference}
                  listingRequested={partnerCapital ? `${config.county} — ${config.businessLabel}` : isNonQuotaBusiness
                    ? `${config.county} ${shortLicenseType} Restaurant Business`
                    : isSeparateQuotaOffer
                      ? `${config.county} ${shortLicenseType} Liquor License + ${config.businessLabel}`
                      : `${config.county} ${shortLicenseType} Liquor License — Business Purchase Required`}
                  listingCounty={config.county}
                  licenseType={shortLicenseType}
                  askingPrice={partnerCapital ? `${partnerCapital} ${tr("minimum liquid cash investment capital sought", "capital de inversión líquido mínimo requerido")}` : usesBusinessFinancing
                    ? isQuotaLeaseOnly
                      ? `${config.packagePrice} business asking price; 4COP Quota available via lease`
                      : `${config.packagePrice} business asking price; no separate quota-license value`
                    : isSeparateQuotaOffer && usesFllmMedian
                      ? `${config.packagePrice} business asking price; 4COP Quota offered separately; ${quotaMarketReference} FLLM county median disclosed ask; seller financing available`
                      : isSeparateQuotaOffer
                        ? `${config.packagePrice} business asking price; 4COP Quota offered separately; seller financing available`
                        : usesFllmMedian
                          ? `${quotaMarketReference} FLLM county median disclosed ask; ${config.packagePrice} total business package`
                          : includedOnly ? config.packagePrice + " including the 4COP quota license" : `${config.askingPrice} license asking price; ${config.packagePrice} total business package`}
                  listingStatus={statusLabel}
                  listingUrl={config.canonicalPath}
                  recipientKind={partnerCapital ? "owner" : config.sellerDirect ? "seller" : "broker"}
                  inquiryTypeOverride={partnerCapital ? "Direct Owner Partnership Inquiry" : config.sellerDirect ? undefined : "Specific Buyer Featured Business Package Inquiry"}
                  locale={config.locale}
                  previewCaptureOnly={Boolean(config.approvalPreview && !beerWinePreview)}
                  showFinancingCalculator={!partnerCapital && usesBusinessFinancing && (!config.approvalPreview || Boolean(config.showPreviewFinancingCalculator))}
                  financingCalculatorMode={usesBusinessFinancing ? "sba-business" : "license"}
                  financingPurchasePrice={partnerCapital ? undefined : usesBusinessFinancing ? config.packagePriceNumber : quotaMarketReferenceNumber}
                  financingDownPayment={!partnerCapital && usesBusinessFinancing ? Math.round(config.packagePriceNumber * 0.1) : undefined}
/>}
              </div>

              {partnerCapital ? null : isNonQuotaBusiness ? (
                <section
                  className="marketplace-listing-finance-promo marketplace-listing-ira-promo"
                  aria-labelledby="listing-ira-rollover-title"
                >
                  <span>{tr("FLLM Retirement-Fund Coordination", "Coordinación de fondos de jubilación de FLLM")}</span>
                  <h2 id="listing-ira-rollover-title">{tr("Self-Directed IRA Rollover Service", "Servicio de transferencia a una IRA autodirigida")}</h2>
                  <p>
                    {tr("Explore whether eligible retirement funds may be transferred or rolled over to a self-directed IRA structure considered for this business acquisition.", "Explore si fondos de jubilación elegibles pueden transferirse a una estructura IRA autodirigida considerada para esta adquisición comercial.")}
                  </p>
                  <Link
                    className="marketplace-listing-finance-button"
                    href="/self-directed-ira-liquor-license-lending#ira-setup-assistance"
                  >
                    {tr("Review Rollover Assistance", "Revisar asistencia para transferencias")}
                  </Link>
                  <small>
                    {tr("FLLM coordinates administrative setup and introductions only. Custodian acceptance, transaction eligibility, prohibited-transaction review, tax treatment, and any investment decision require independent professional review.", "FLLM únicamente coordina la configuración administrativa y las presentaciones. La aceptación del custodio, la elegibilidad de la transacción, la revisión de transacciones prohibidas, el tratamiento fiscal y cualquier decisión de inversión requieren revisión profesional independiente.")}
                  </small>
                </section>
              ) : (
                <>
                  <section
                    className="marketplace-listing-appraisal-card"
                    aria-labelledby="listing-appraisal-promo-title"
                  >
                    <img
                      src="/assets/fllm-formal-appraisal-preview-v1.webp"
                      alt={tr("Sample FLLM formal liquor license appraisal report", "Ejemplo de informe formal de tasación de licencia de licor de FLLM")}
                    />
                    <div>
                      <span>{tr("Professional License Valuation", "Valoración profesional de licencia")}</span>
                      <h2 id="listing-appraisal-promo-title">{tr("Order a Liquor License Appraisal", "Solicite una tasación de licencia de licor")}</h2>
                      <p>{tr("Get a license-specific valuation supported by county market evidence and regulatory research.", "Obtenga una valoración específica de la licencia respaldada por evidencia del mercado del condado e investigación regulatoria.")}</p>
                      <Link className="marketplace-listing-appraisal-button" href="/florida-liquor-license-appraisal#order-form">{tr("Order an Appraisal", "Solicitar una tasación")}</Link>
                      <Link className="marketplace-listing-heat-map-link" href="/?open=heat-map">{tr("Explore the Florida License Heat Map →", "Explorar el mapa de calor de licencias de Florida →")}</Link>
                    </div>
                  </section>

                  <div className="antezza-calculator-slot">
                    <ListingSidebarLoanCalculator
                      initialPurchasePrice={quotaMarketReferenceNumber}
                      initialDownPayment={Math.round(quotaMarketReferenceNumber * 0.2)}
                      mode="license"
                      locale={config.locale}
                    />
                  </div>
                </>
              )}

              <section
                className="marketplace-listing-sticky-contact"
                aria-label={`Contact ${config.broker.name} about listing ${config.listingReference}`}
              >
                <span>{partnerCapital ? tr("Interested in the partnership?", "¿Le interesa la asociación?") : tr("Interested in this business?", "¿Le interesa este negocio?")}</span>
                <h2>{config.broker.name}</h2>
                <p>{config.broker.brokerage}</p>
                <a
                  className="marketplace-listing-sticky-contact-call"
                  href={phoneHref(config.broker.phone)}
                  aria-label={`Call ${partnerCapital ? "owner" : config.sellerDirect ? "seller" : "listing broker"} ${config.broker.name} at ${config.broker.phone}`}
                >
                  <span className="marketplace-listing-sticky-contact-call-label">
                    {partnerCapital ? tr("Call Owner", "Llamar al propietario") : config.sellerDirect ? tr("Call Seller", "Llamar al vendedor") : tr("Call Listing Broker", "Llamar al corredor")}
                  </span>
                  <span
                    className="marketplace-listing-sticky-contact-call-phone"
                    aria-hidden="true"
                  >
                    {config.broker.phone}
                  </span>
                </a>
                {beerWinePreview || directSfsSeller ? <a className="marketplace-listing-sticky-contact-request" href={"#"+config.listingReference.toLowerCase()+"-request-information"}>{tr("Request Information","Solicitar información")}</a> : config.approvalPreview ? <a className="marketplace-listing-sticky-contact-request" href={config.broker.listingUrl} target="_blank" rel="noopener noreferrer">{tr("View Seller Advertisement", "Ver anuncio del vendedor")}</a> : <a
                  className="marketplace-listing-sticky-contact-request"
                  href={`#${config.listingReference.toLowerCase()}-request-information`}
                >
                  {tr("Request Information", "Solicitar información")}
                </a>}
              </section>
            </aside>
          </div>

          <div className="marketplace-listing-disclaimer">
            {tr("Marketplace information is provided for informational purposes and remains subject to seller or broker confirmation. Florida Liquor License Market does not guarantee business performance, license status, availability, transfer approval, package price, license price, lease terms, or transaction terms. Independent legal, tax, financial, licensing, zoning, and regulatory review is recommended.", "La información del mercado se proporciona únicamente con fines informativos y está sujeta a confirmación por parte del vendedor o corredor. Florida Liquor License Market no garantiza el rendimiento del negocio, el estado o disponibilidad de la licencia, la aprobación de transferencias, el precio del paquete o de la licencia, los términos del arrendamiento ni los términos de la transacción. Se recomienda una revisión legal, fiscal, financiera, de licencias, zonificación y regulación independiente.")}
          </div>
        </div>
      </section>
    </main>
  );
}
