import {ad,isPublished} from "@/lib/fishman-publication";
import type { MetadataRoute } from "next";
import { ABT_FORMS } from "@/data/abt-forms";
import { countyValuationGuideHref, countyValuationGuideSlugs } from "@/data/county-valuation-guides";
import { indexableCounties } from "@/data/florida-counties";
import { NEWS_ARTICLES } from "@/data/news-articles";
import { restaurantCuisines, restaurantCuisineHref } from "@/data/restaurant-cuisines";
import { indexableListingPages, listingPageHref } from "@/lib/listing-page-urls";
import { getMarketplaceListings } from "@/lib/listing-store";
import {
  businessMarketRecordHref,
  businessQuotaListingRecords,
  passesBusinessMarketSourcePolicy,
} from "@/lib/business-quota-listings";

const siteUrl = "https://www.floridaliquorlicensemarket.com";

// Recompute the sitemap against approved live inventory on every crawl.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const corePages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/es`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: { en: siteUrl, es: `${siteUrl}/es` } } },
    { url: `${siteUrl}/es/licencias-en-venta`, lastModified, changeFrequency: "daily", priority: 0.86, alternates: { languages: { en: `${siteUrl}/listings`, es: `${siteUrl}/es/licencias-en-venta` } } },
    { url: `${siteUrl}/es/vender-licencia`, lastModified, changeFrequency: "monthly", priority: 0.76, alternates: { languages: { en: `${siteUrl}/sell-your-license`, es: `${siteUrl}/es/vender-licencia` } } },
    { url: `${siteUrl}/es/financiamiento`, lastModified, changeFrequency: "monthly", priority: 0.76, alternates: { languages: { en: `${siteUrl}/financing`, es: `${siteUrl}/es/financiamiento` } } },
    { url: `${siteUrl}/es/tipos-de-licencias`, lastModified, changeFrequency: "monthly", priority: 0.78, alternates: { languages: { en: `${siteUrl}/resources/florida-liquor-license-types`, es: `${siteUrl}/es/tipos-de-licencias` } } },
    { url: `${siteUrl}/es/leyes`, lastModified, changeFrequency: "monthly", priority: 0.72, alternates: { languages: { en: `${siteUrl}/resources/florida-liquor-license-laws`, es: `${siteUrl}/es/leyes` } } },
    { url: `${siteUrl}/listings`, lastModified, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/businesses-with-quota-licenses`, lastModified, changeFrequency: "daily", priority: 0.88 },
    { url: `${siteUrl}/florida-business-buyer-match`, lastModified, changeFrequency: "daily", priority: 0.91 },
    { url: `${siteUrl}/list-your-business`, lastModified, changeFrequency: "weekly", priority: 0.75 },
    { url: `${siteUrl}/florida-liquor-license-market-platform`, lastModified, changeFrequency: "weekly", priority: 0.91 },
    { url: `${siteUrl}/businesses-with-quota-licenses/bars`, lastModified, changeFrequency: "weekly", priority: 0.86 },
    { url: `${siteUrl}/bars-for-sale-with-liquor-licenses`, lastModified, changeFrequency: "daily", priority: 0.93 },
    { url: `${siteUrl}/businesses-with-quota-licenses/liquor-stores`, lastModified, changeFrequency: "weekly", priority: 0.86 },
    { url: `${siteUrl}/businesses-with-quota-licenses/nightclubs`, lastModified, changeFrequency: "weekly", priority: 0.86 },
    { url: `${siteUrl}/nightclubs-for-sale-with-liquor-licenses`, lastModified, changeFrequency: "daily", priority: 0.92 },
    { url: `${siteUrl}/nightclubs-for-sale/miami`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/cities/orlando`, lastModified, changeFrequency: "daily", priority: 0.92 },
    { url: `${siteUrl}/cities/miami`, lastModified, changeFrequency: "daily", priority: 0.93 },
    { url: `${siteUrl}/cities/clearwater`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/cities/st-petersburg`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/nightclubs-for-sale/broward`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/nightclubs-for-sale/orlando`, lastModified, changeFrequency: "daily", priority: 0.88 },
    { url: `${siteUrl}/nightclubs-for-sale/tampa`, lastModified, changeFrequency: "daily", priority: 0.88 },
    { url: `${siteUrl}/businesses-with-quota-licenses/gentlemens-clubs`, lastModified, changeFrequency: "weekly", priority: 0.86 },
    { url: `${siteUrl}/gentlemens-clubs-for-sale-with-liquor-licenses`, lastModified, changeFrequency: "daily", priority: 0.92 },
    { url: `${siteUrl}/miami-gentlemens-clubs-for-sale-with-liquor-license`, lastModified, changeFrequency: "daily", priority: 0.91 },
    { url: `${siteUrl}/businesses-with-quota-licenses/marinas`, lastModified, changeFrequency: "weekly", priority: 0.82 },
    { url: `${siteUrl}/restaurants-with-liquor-licenses`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/sell-florida-restaurant`, lastModified, changeFrequency: "weekly", priority: 0.88 },
    { url: `${siteUrl}/buy-florida-restaurant`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/where-to-find-florida-restaurants-for-sale-with-liquor-licenses`, lastModified, changeFrequency: "daily", priority: 0.91 },
    { url: `${siteUrl}/restaurants-for-sale/weston`, lastModified, changeFrequency: "daily", priority: 0.88 },
    { url: `${siteUrl}/restaurants-for-sale/south-florida`, lastModified, changeFrequency: "daily", priority: 0.91 },
    { url: `${siteUrl}/restaurants-for-sale/miami`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/restaurants-for-sale/orlando`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/restaurants-for-sale/fort-lauderdale`, lastModified, changeFrequency: "daily", priority: 0.89 },
    { url: `${siteUrl}/restaurants-for-sale/broward-county`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/restaurants-for-sale/tampa`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/restaurants-for-sale/jacksonville`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/restaurants-for-sale/delray-beach`, lastModified, changeFrequency: "daily", priority: 0.89 },
    { url: `${siteUrl}/listings/fllm-antezza`, lastModified, changeFrequency: "daily", priority: 0.86 },
    { url: `${siteUrl}/listings/fllm-desamours`, lastModified, changeFrequency: "daily", priority: 0.86 },
    { url: `${siteUrl}/listings/fllm-solano`, lastModified, changeFrequency: "daily", priority: 0.86, alternates: { languages: { "en-US": `${siteUrl}/listings/fllm-solano`, "es-US": `${siteUrl}/es/listings/fllm-solano` } } },
    { url: `${siteUrl}/es/listings/fllm-solano`, lastModified, changeFrequency: "daily", priority: 0.8, alternates: { languages: { "en-US": `${siteUrl}/listings/fllm-solano`, "es-US": `${siteUrl}/es/listings/fllm-solano` } } },
    { url: `${siteUrl}/florida-liquor-licenses-for-sale`, lastModified, changeFrequency: "daily", priority: 0.99 },
    { url: `${siteUrl}/exchange`, lastModified, changeFrequency: "daily", priority: 0.98 },
    { url: `${siteUrl}/buy-florida-liquor-license`, lastModified, changeFrequency: "daily", priority: 0.98 },
    { url: `${siteUrl}/free-guide`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/how-to-buy-florida-liquor-license`, lastModified, changeFrequency: "monthly", priority: 0.95 },
    { url: `${siteUrl}/how-to-sell-florida-liquor-license`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/florida-liquor-store-license`, lastModified, changeFrequency: "monthly", priority: 0.93 },
    { url: `${siteUrl}/how-to-open-a-liquor-store-in-florida`, lastModified, changeFrequency: "monthly", priority: 0.91 },
    { url: `${siteUrl}/florida-liquor-license-broker`, lastModified, changeFrequency: "weekly", priority: 0.98 },
    { url: `${siteUrl}/florida-liquor-license-broker-fees`, lastModified, changeFrequency: "monthly", priority: 0.93 },
    { url: `${siteUrl}/florida-liquor-license-marketing-for-brokers`, lastModified, changeFrequency: "weekly", priority: 0.88 },
    { url: `${siteUrl}/how-to-finance-florida-liquor-license`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/sba-7a-liquor-license-business-financing`, lastModified, changeFrequency: "monthly", priority: 0.86 },
    { url: `${siteUrl}/florida-liquor-license-sba-appraisal`, lastModified, changeFrequency: "weekly", priority: 0.93 },
    { url: `${siteUrl}/private-liquor-license-lenders`, lastModified, changeFrequency: "monthly", priority: 0.82 },
    { url: `${siteUrl}/self-directed-ira-liquor-license-lending`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/florida-4cop-liquor-license-for-sale`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/are-florida-quota-liquor-licenses-worth-it`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/florida-3ps-liquor-license-for-sale`, lastModified, changeFrequency: "daily", priority: 0.85 },
    { url: `${siteUrl}/broward-county-liquor-license-for-sale`, lastModified, changeFrequency: "daily", priority: 0.95 },
    { url: `${siteUrl}/brevard-county-liquor-license-for-sale`, lastModified, changeFrequency: "daily", priority: 0.94 },
    { url: `${siteUrl}/marion-county-liquor-license-for-sale`, lastModified, changeFrequency: "daily", priority: 0.94 },
    { url: `${siteUrl}/license-types/4cop-quota`, lastModified, changeFrequency: "monthly", priority: 0.82 },
    { url: `${siteUrl}/license-types/gentlemens-clubs-4cop-quota`, lastModified, changeFrequency: "monthly", priority: 0.78 },
    { url: `${siteUrl}/license-types/3ps-package-store`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/license-types/2cop-beer-wine`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/license-types/4cop-sfs-restaurant`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/florida-liquor-license-value`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/florida-quota-liquor-license-cost`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/florida-liquor-license-appraisal`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/florida-liquor-license-value-expert-witness`, lastModified, changeFrequency: "weekly", priority: 0.92 },
    { url: `${siteUrl}/florida-liquor-license-news`, lastModified, changeFrequency: "daily", priority: 0.75 },
    { url: `${siteUrl}/florida-liquor-license-court-decisions`, lastModified, changeFrequency: "monthly", priority: 0.78 },
    { url: `${siteUrl}/florida-liquor-license-news/park-street-trust-florida-quota-license-court-findings`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/florida-liquor-license-lottery`, lastModified, changeFrequency: "daily", priority: 0.82 },
    { url: `${siteUrl}/dbpr-abt-6002`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/counties`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/florida-quota-liquor-license-market-report`, lastModified, changeFrequency: "daily", priority: 0.96 },
    { url: `${siteUrl}/florida-liquor-license-market-index`, lastModified, changeFrequency: "daily", priority: 0.94 },
    { url: `${siteUrl}/research`, lastModified, changeFrequency: "weekly", priority: 0.82 },
    { url: `${siteUrl}/data-access`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/sell-your-license`, lastModified, changeFrequency: "monthly", priority: 0.82 },
    { url: `${siteUrl}/brokers/list-your-license`, lastModified, changeFrequency: "weekly", priority: 0.82 },
    { url: `${siteUrl}/financing`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/transaction-services`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/investment-opportunities`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/careers`, lastModified, changeFrequency: "monthly", priority: 0.45 },
    { url: `${siteUrl}/resources`, lastModified, changeFrequency: "monthly", priority: 0.86 },
    { url: `${siteUrl}/resources/forms`, lastModified, changeFrequency: "weekly", priority: 0.82 },
    { url: `${siteUrl}/resources/application-center`, lastModified, changeFrequency: "weekly", priority: 0.76 },
    { url: `${siteUrl}/resources/quota-transfer-fee-calculator`, lastModified, changeFrequency: "monthly", priority: 0.65 },
    { url: `${siteUrl}/resources/liquor-license-attorneys`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/resources/florida-liquor-license-property-or-privilege`, lastModified, changeFrequency: "monthly", priority: 0.68 },
    { url: `${siteUrl}/resources/florida-liquor-license-age-property-rights`, lastModified, changeFrequency: "monthly", priority: 0.76 },
    { url: `${siteUrl}/resources/liquor-license-attorneys/apply`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/resources/florida-department-of-revenue`, lastModified, changeFrequency: "monthly", priority: 0.58 },
    { url: `${siteUrl}/resources/florida-liquor-license-types`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/resources/florida-liquor-license-system`, lastModified, changeFrequency: "monthly", priority: 0.72 },
    { url: `${siteUrl}/resources/license-fees`, lastModified, changeFrequency: "monthly", priority: 0.58 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.55 },
  ];

  const abtFormPages: MetadataRoute.Sitemap = ABT_FORMS
    .filter((form) => form.id !== "abt-6002")
    .map((form) => ({
      url: `${siteUrl}/resources/forms/${form.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  const newsArticlePages: MetadataRoute.Sitemap = NEWS_ARTICLES.map((article) => ({
    url: `${siteUrl}/florida-liquor-license-news/${article.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const countyPages: MetadataRoute.Sitemap = indexableCounties.map((county) => ({
    url: `${siteUrl}/counties/${county.slug}`,
    lastModified,
    changeFrequency: "daily",
    priority: county.featured ? 0.85 : 0.7,
  }));

  const countyValuationPages: MetadataRoute.Sitemap = countyValuationGuideSlugs.map((slug) => ({
    url: `${siteUrl}${countyValuationGuideHref(slug)}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const marketplaceListings = await getMarketplaceListings();
  const listingPages: MetadataRoute.Sitemap = indexableListingPages(marketplaceListings).map(({ listing }) => ({
    url: `${siteUrl}${listingPageHref(listing)}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  const restaurantCuisinePages: MetadataRoute.Sitemap = restaurantCuisines
    .filter((definition) =>
      businessQuotaListingRecords.some(
        (listing) =>
          passesBusinessMarketSourcePolicy(listing) &&
          listing.businessCategory === "Restaurant" &&
          listing.cuisines?.includes(definition.label),
      ),
    )
    .map((definition) => ({
      url: `${siteUrl}${restaurantCuisineHref(definition.slug)}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.84,
    }));

  const businessMarketRecordPages: MetadataRoute.Sitemap = businessQuotaListingRecords
    .filter(
      (listing) =>
        listing.listingTier === "market" &&
        passesBusinessMarketSourcePolicy(listing),
    )
    .map((listing) => ({
      url: `${siteUrl}${businessMarketRecordHref(listing)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.72,
    }));

  return [
    ...corePages,
    ...abtFormPages,
    ...newsArticlePages,
    ...countyPages,
    ...countyValuationPages,
    ...listingPages,
    ...restaurantCuisinePages,
    ...businessMarketRecordPages,
    { url: `${siteUrl}/listings/fllm-butz-7b9d26`, lastModified, priority: 0.85 },
    { url: `${siteUrl}/es/listings/fllm-butz-7b9d26`, lastModified, priority: 0.85 },
    ...((await isPublished()) ? [ad.href, "/es"+ad.href, ad.href+"/ja", ad.href+"/zh"].map(path=>({url:siteUrl+path,lastModified})) : []),
  ];
}
