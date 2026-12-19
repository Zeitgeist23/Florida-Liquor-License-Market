import { santaRosaFeaturedRef } from "@/lib/public-quota-details";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import CountyMarketDataPanel from "@/components/CountyMarketDataPanel";
import BusinessQuotaListingCard from "@/components/BusinessQuotaListingCard";
import FloridaCountyMap from "@/components/FloridaCountyMap";
import MarketplaceListingCard from "@/components/MarketplaceListingCard";
import { countyValuationGuideHref, isCountyValuationGuide } from "@/data/county-valuation-guides";
import { getCountyBySlug } from "@/data/florida-counties";
import type { Listing } from "@/data/listings";
import {
  countyListingDescription,
} from "@/lib/county-listing-descriptions";
import { businessLicenseListingsForCounty } from "@/lib/business-quota-listings";
import { withMarketLicenseValues } from "@/lib/business-quota-market-values";
import { listingPageHref } from "@/lib/listing-page-urls";
import { sellerFinancingLabel } from "@/lib/listing-inventory-class";
import { palmBeachFeaturedLicenseRef, palmBeachFinancingCopy } from "@/lib/palm-beach-featured-license";
import { getMarketplaceListings } from "@/lib/listing-store";
import { getVisibleMarketplaceListings } from "@/lib/visible-marketplace-listings";
import "./county-page.css";
import "../../listings/listings-premium.css";
import "../../listings/listings-map-size.css";
import "../../listings/listings-county-links.css";
import "../../listings/listings-conversion-cards.css";
import "../../listings/listings-card-overlap-fix.css";
import "../../listings/listings-view-button-edge-fix.css";
import "../../businesses-with-quota-licenses/business-inventory.css";

const siteUrl = "https://www.floridaliquorlicensemarket.com";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type CountyBuyerResource = {
  title: string;
  description: string;
  links: Array<{ href: string; label: string }>;
};

const countyBuyerResources: Record<string, CountyBuyerResource> = {
  alachua: {
    title: "Gainesville and Alachua County premises review",
    description:
      "An Alachua County quota liquor license may be transferred to an eligible location in Gainesville or elsewhere in Alachua County, but the license does not by itself approve a particular premises. Buyers should confirm whether the address is inside Gainesville or unincorporated Alachua County, then verify zoning, local alcoholic-beverage requirements, permitted use, and the separate DBPR transfer or change-of-location process before closing.",
    links: [
      {
        href: "https://www.gainesvillefl.gov/Government-Pages/Government/Departments/Sustainable-Development/Planning-Division/Planning-Forms",
        label: "City of Gainesville planning and alcohol forms",
      },
      {
        href: "https://growth-management.alachuacounty.us/zoning",
        label: "Alachua County zoning districts and uses",
      },
    ],
  },
  lee: {
    title: "Fort Myers, Cape Coral, and Lee County premises review",
    description:
      "A Lee County quota liquor license may be transferred to an eligible location in Fort Myers, Cape Coral, or elsewhere in Lee County, but the license does not by itself approve a particular premises. Buyers should identify the city or unincorporated-county jurisdiction and confirm zoning, local alcoholic-beverage requirements, permitted use, and the separate DBPR transfer or change-of-location process before closing.",
    links: [
      {
        href: "https://www.leegov.com/dcd/zoning",
        label: "Lee County zoning",
      },
      {
        href: "https://www.capecoral.gov/departments/development_services/city_planning_division/zoning.php",
        label: "City of Cape Coral zoning and ABT sign-off",
      },
    ],
  },
  "miami-dade": {
    title: "Miami-Dade County and City of Miami premises review",
    description:
      "A Miami-Dade County quota liquor license can serve markets including Miami, Miami Beach, Doral, Hialeah, Homestead, and Coral Gables, but the license does not automatically approve a particular premises. Buyers should identify the governing municipality or unincorporated county jurisdiction and confirm zoning, certificates of use, local alcoholic-beverage approvals, and the separate DBPR transfer or change-of-location requirements.",
    links: [
      {
        href: "https://www.miami.gov/Planning-Zoning-Land-Use",
        label: "City of Miami Planning, Zoning and Land Use",
      },
      {
        href: "https://www.miami.gov/Planning-Zoning-Land-Use/Get-An-Alcohol-Reservation-Letter",
        label: "City of Miami Alcohol Reservation Letter",
      },
    ],
  },
  duval: {
    title: "Jacksonville and Duval County premises review",
    description:
      "A Duval County quota license remains county-specific, but ownership of the license does not by itself approve a Jacksonville location. Before committing to a premises, buyers should confirm the proposed use, zoning, certificates, local approvals, and the separate DBPR transfer or change-of-location requirements.",
    links: [
      {
        href: "https://www.jacksonville.gov/departments/planning-department",
        label: "Jacksonville Planning Department",
      },
      {
        href: "https://www.jacksonville.gov/departments/public-works/development-services-division/zoning-section",
        label: "Jacksonville Zoning Section",
      },
    ],
  },
  "st-johns": {
    title: "St. Augustine and St. Johns County premises review",
    description:
      "A St. Johns County quota license can serve markets including St. Augustine and Ponte Vedra Beach, but the license does not automatically approve a particular address. Buyers should identify the governing local jurisdiction and confirm land use, zoning, historic-district rules when applicable, local approvals, and the separate DBPR transfer or change-of-location requirements.",
    links: [
      {
        href: "https://www.sjcfl.us/departments/planning-and-zoning/",
        label: "St. Johns County Planning and Zoning",
      },
      {
        href: "https://www.citystaug.com/198/Planning-Zoning",
        label: "City of St. Augustine Planning and Zoning",
      },
    ],
  },
};

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function median(values: number[]) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

const getCountyListingSnapshot = cache(async (countyName: string) => {
  const marketplaceListings = getVisibleMarketplaceListings(await getMarketplaceListings());
  const countyListings = marketplaceListings.filter((listing) => listing.county === countyName);
  const active = countyListings.filter((listing) => Boolean(listing.sourceRef));
  const featuredLicense = active.find((listing) =>
    listing.pinnedOnListingsPage && (listing.sourceRef === palmBeachFeaturedLicenseRef || listing.sourceRef === santaRosaFeaturedRef),
  );
  const available = featuredLicense
    ? [featuredLicense, ...active.filter((listing) => listing !== featuredLicense)]
    : active;
  const sold = countyListings.filter((listing) => !listing.sourceRef);
  const disclosedPrices = available
    .map((listing) => listing.price)
    .filter((price): price is number => typeof price === "number" && Number.isFinite(price) && price > 0);

  return {
    available,
    featuredLicense,
    sold,
    lowest: disclosedPrices.length ? Math.min(...disclosedPrices) : null,
    highest: disclosedPrices.length ? Math.max(...disclosedPrices) : null,
    medianPrice: median(disclosedPrices),
  };
});

function countySearchCopy(
  county: NonNullable<ReturnType<typeof getCountyBySlug>>,
  snapshot: Awaited<ReturnType<typeof getCountyListingSnapshot>>,
) {
  const { name, slug } = county;
  const { available, lowest, highest } = snapshot;
  const targetMarkets: Record<string, string> = {
    "indian-river": "Indian River County",
    sarasota: "Sarasota County",
    "st-johns": "St. Johns County",
    hillsborough: "Tampa & Hillsborough County",
  };
  const localMarket = targetMarkets[slug];
  if (localMarket) {
    if (!available.length) {
      return {
        title: localMarket + " Liquor Licenses | 4COP & 3PS Alerts",
        description: "FLLM has no active listings in " + name + " today. Get free alerts when a 4COP or 3PS license becomes available.",
      };
    }
    const ask = lowest === null ? "" : lowest === highest && available.length === 1
      ? " | " + money(lowest) : " | From " + money(lowest);
    const pricing = lowest === null ? "Request asking prices" : highest !== null && highest !== lowest
      ? "Compare asking prices from " + money(lowest) + " to " + money(highest)
      : "See the listed asking price of " + money(lowest);
    return {
      title: localMarket + (ask ? " Liquor Licenses" + ask : " Liquor Licenses for Sale | FLLM"),
      description: pricing + " in " + name + ". Contact FLLM to confirm availability or discuss an offer.",
    };
  }
  const markets: Record<string, string> = {
    collier: "Naples & Collier County", duval: "Jacksonville", sarasota: "Sarasota",
    monroe: "Key West & Monroe County", hillsborough: "Tampa & Hillsborough County",
    orange: "Orlando & Orange County", marion: "Ocala & Marion County",
  };
  const market = markets[slug] || name;
  const city = county.primaryCities[0];
  const area = slug === "monroe" ? "the Florida Keys" : city && !name.startsWith(city + " ") ? city + " and " + name : name;
  if (!available.length) {
    return {
      title: market + " Liquor Licenses | Availability Alerts",
      description: "No active FLLM listings in " + name + " today. Get free email alerts when a matching 4COP or 3PS license is listed in " + area + ".",
    };
  }
  const count = available.length;
  const intro = (count === 1 ? "View 1 liquor license" : "Compare " + count + " liquor licenses") + " for sale in " + name + ". ";
  const title = market + " Liquor Licenses for Sale";
  if (lowest === null || highest === null) {
    return { title, description: intro + "Check license types and request current asking prices and availability." };
  }
  const compact = (n: number) => n % 1000 === 0 ? "$" + n / 1000 + "K" : money(n);
  const range = lowest !== highest;
  const showRange = range && ["sarasota", "sumter"].includes(slug);
  const price = range ? "Disclosed asking prices range from " + money(lowest) + " to " + money(highest) + ". "
    : "Disclosed asking price of " + money(lowest) + ". ";
  const action = slug === "duval" ? "Check Jacksonville availability." : slug === "collier" ? "Check Naples availability and inquire." : "View details and inquire.";
  return {
    title: showRange ? title + " | " + compact(lowest) + "–" + compact(highest)
      : slug === "collier" ? market + " Liquor Licenses from " + money(lowest)
      : title + (range ? " | From " : " | ") + money(lowest),
    description: intro + price + action,
  };
}

function absoluteImageUrl(image: string | undefined) {
  if (!image) return undefined;
  if (/^https?:\/\//i.test(image)) return image;
  return `${siteUrl}${image.startsWith("/") ? image : `/${image}`}`;
}

function listingKey(listing: Listing) {
  return listing.sourceRef ?? `${listing.county}-${listing.type}-${listing.priceLabel}`;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const county = getCountyBySlug(slug);
  if (!county) return {};

  const snapshot = await getCountyListingSnapshot(county.name);
  const canonical = `${siteUrl}/counties/${county.slug}`;
  const { title, description } = countySearchCopy(county, snapshot);

  return {
    title,
    description,
    alternates: { canonical },
    robots: county.indexable
      ? { index: true, follow: true }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: "Florida Liquor License Market",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CountyPage({ params }: PageProps) {
  const { slug } = await params;
  const county = getCountyBySlug(slug);
  if (!county) notFound();

  const snapshot = await getCountyListingSnapshot(county.name);
  const { available, sold, lowest, highest, medianPrice, featuredLicense } = snapshot;
  const financingCopy = featuredLicense && palmBeachFinancingCopy(featuredLicense, sellerFinancingLabel(featuredLicense));
  const featuredLinkText = featuredLicense?.sourceRef === santaRosaFeaturedRef
    ? `Featured Santa Rosa County 4COP/3PS quota license for sale — ${featuredLicense.priceLabel}`
    : financingCopy?.linkText;
  const businessPackages = withMarketLicenseValues(
    businessLicenseListingsForCounty(county.name),
    available,
  );
  const barBusinessPackages = businessPackages.filter(
    (listing) =>
      listing.businessCategory === "Bar" ||
      /bar|pub|tavern|lounge/i.test(`${listing.title} ${listing.businessType}`),
  );
  const canonical = `${siteUrl}/counties/${county.slug}`;
  const inventoryHref = "#available-licenses";
  const cityText = county.primaryCities.length ? county.primaryCities.join(", ") : county.name.replace(" County", "");
  const buyerResource = countyBuyerResources[county.slug];
  const { description: countySearchSummary } = countySearchCopy(county, snapshot);
  const alertHref = "/license-alerts?county=" + encodeURIComponent(county.name);
  const buyerAction = available.length ? (
    <Link className="county-button county-button-gold" href={inventoryHref}>Browse {county.name} Licenses for Sale</Link>
  ) : (
    <Link className="county-button county-button-gold" href={alertHref}>Get Free {county.name} Alerts</Link>
  );
  const nearby = county.nearbyCounties
    .map((nearbySlug) => getCountyBySlug(nearbySlug))
    .filter((value): value is NonNullable<typeof value> => Boolean(value));

  const pricingAnswer = lowest === null || highest === null
    ? `There is no single fixed market price for a transferable quota liquor license in ${county.name}. Asking prices vary with license type, supply, seller terms, availability, and market conditions, so buyers should compare current inventory and confirm pricing before relying on it.`
    : lowest === highest
      ? `The current disclosed asking-price snapshot on Florida Liquor License Market includes a ${county.name} opportunity at ${money(lowest)}. Asking prices can change as listings are added, removed, repriced, or sold, so buyers should confirm current availability and terms.`
      : `Current disclosed asking prices on Florida Liquor License Market range from ${money(lowest)} to ${money(highest)} in ${county.name}${medianPrice === null ? "" : `, with a median disclosed ask of ${money(medianPrice)}`}. Asking prices can change as inventory and seller terms change.`;

  const faqs = [
    {
      question: `How much does a liquor license cost in ${county.name}?`,
      answer: pricingAnswer,
    },
    {
      question: `What liquor-license types may appear in ${county.name}?`,
      answer: `Marketplace inventory may include 4COP quota interests and 3PS quota or package-store interests. The permitted use depends on the license category, the proposed premises, local approvals, and approval of the transfer by the Florida Division of Alcoholic Beverages and Tobacco.`,
    },
    {
      question: `Are the asking prices for ${county.name} guaranteed?`,
      answer: `No. Asking prices and availability are subject to seller or broker confirmation and may change without notice. Buyers should independently verify the license, transaction structure, liens, transfer requirements, and all material terms.`,
    },
    {
      question: `Where can I browse current liquor licenses for sale in ${county.name}?`,
      answer: `Current ${county.name} marketplace inventory is displayed on this county page and can also be viewed through the Florida Liquor License Market listings page, where buyers can filter by county, license type, asking price, and availability.`,
    },
    {
      question: `Does a license listing include a business or real estate?`,
      answer: `No, not unless a listing expressly says otherwise. The marketplace generally presents liquor-license interests separately from any operating business, leasehold, equipment, inventory, or real estate.`,
    },
    ...(county.slug === "alachua" ? [{
      question: "Can an Alachua County quota liquor license be used in Gainesville?",
      answer: "An Alachua County quota license may be transferred to an eligible Gainesville premises, subject to the license category, City of Gainesville zoning and local requirements, and approval by the Florida Division of Alcoholic Beverages and Tobacco. Buyers should verify the proposed address and use before committing to the license or premises.",
    }] : []),
    ...(county.slug === "lee" ? [{
      question: "Can a Lee County quota liquor license be used in Fort Myers or Cape Coral?",
      answer: "A Lee County quota license may be transferred to an eligible premises in Fort Myers, Cape Coral, or another Lee County location, subject to the license category, the applicable city or county zoning and local requirements, and approval by the Florida Division of Alcoholic Beverages and Tobacco. Buyers should verify the proposed address and use before committing to the license or premises.",
    }] : []),
  ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${county.name} Liquor Licenses for Sale`,
      url: canonical,
      description: countySearchSummary,
      isPartOf: {
        "@type": "WebSite",
        name: "Florida Liquor License Market",
        url: siteUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Florida Counties", item: `${siteUrl}/counties` },
        { "@type": "ListItem", position: 3, name: county.name, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${county.name} liquor licenses for sale`,
      url: canonical,
      numberOfItems: available.length,
      itemListElement: available.slice(0, 30).map((listing, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: `${county.name} ${listing.type} — ${listing.priceLabel}`,
          description: countyListingDescription(county.name),
          sku: listing.sourceRef,
          category: listing.type,
          image: absoluteImageUrl(listing.image),
          url: `${siteUrl}${listingPageHref(listing)}`,
          offers: listing.price === null ? undefined : {
            "@type": "Offer",
            price: listing.price,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}${listingPageHref(listing)}`,
          },
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  const inventorySection = (
      <section className="county-inventory" id="available-licenses">
        <div className="county-shell">
          <div className="county-section-heading">
            <div><span>Current Marketplace Inventory</span><h2>Available Licenses in {county.name}</h2></div>
            <Link href={alertHref}>Get free {county.name} listing alerts ›</Link>
          </div>
          <p className="county-disclaimer">Listings are for liquor-license interests only unless expressly stated otherwise. Prices and availability remain subject to confirmation.</p>

          {available.length ? (
            <div className="results-page county-market-results">
              <div className="results-grid">
                {available.map((listing) => (
                  <MarketplaceListingCard
                    key={listingKey(listing)}
                    listing={listing}
                    id={listing.sourceRef}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="county-empty">
              <strong>No active marketplace listings are currently displayed for {county.name}.</strong>
              <p>Set a price limit and choose the license types you want to hear about.</p>
              <div>{buyerAction}<Link className="county-button county-button-dark" href="/listings">View All Listings</Link></div>
            </div>
          )}
        </div>
      </section>
  );

  return (
    <main className="county-market-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }}
      />

      <header className="county-header county-shell">
        <Link className="county-brand" href="/" aria-label="Florida Liquor License Market home">
          <img src="/assets/brand-sharp.svg" alt="Florida Liquor License Market" />
        </Link>
        <nav aria-label="County market navigation">
          <Link href="/listings">Florida Listings</Link>
          <Link href="/counties">Browse Counties</Link>
          <Link href="/financing">Financing</Link>
          <Link className="county-nav-cta" href="/sell-your-license">List Your License</Link>
        </nav>
      </header>

      <section className="county-hero">
        <div className="county-shell county-hero-grid">
          <div>
            <div className="county-breadcrumbs">
              <Link href="/">Home</Link><span>›</span><Link href="/counties">Counties</Link><span>›</span><strong>{county.name}</strong>
            </div>
            <span className="county-kicker">Florida Quota License Marketplace</span>
            <h1>{county.name} Liquor Licenses {available.length ? "for Sale" : "and Availability Alerts"}</h1>
            <p>{countySearchSummary}</p>
            {featuredLicense && featuredLinkText && (
              <p><Link className="county-featured-offer-link" href={listingPageHref(featuredLicense)}>{featuredLinkText}</Link></p>
            )}
            <div className="county-hero-actions">
              {buyerAction}
              {isCountyValuationGuide(county.slug) ? <Link className="county-button county-button-dark" href={countyValuationGuideHref(county.slug)}>Check {county.name} License Value</Link> : null}
              <Link className="county-button county-button-dark" href="/sell-your-license">List a License</Link>
            </div>
          </div>
          <div className="county-map-card" aria-label={`${county.name} map`}>
            <FloridaCountyMap county={county.name} enlarged />
            <strong>{county.name}</strong>
            <span>{cityText}</span>
          </div>
        </div>
      </section>

      {inventorySection}
      <section className="county-guide county-shell" aria-label="Buyer resources">
        <article>
          <span>Buyer questions</span>
          <h2>Finding a license in {county.name}</h2>
          <p>{available.length ? "Open a listing to ask about availability, seller terms and the proposed transfer date." : "Use a free alert to track new listings, or ask FLLM about your search."} Share your intended use, budget and proposed location in {county.name}.</p>
          <Link className="county-button county-button-dark" href="/contact">Ask FLLM about {county.name}</Link>
        </article>
        <article>
          <span>Purchase planning</span>
          <h2>Financing a {county.name} liquor license</h2>
          {lowest !== null && <p>At the lowest disclosed ask of {money(lowest)}, an illustrative 20% cash contribution of {money(Math.round(lowest * 0.2))} would leave {money(lowest - Math.round(lowest * 0.2))} before fees. This example assumes no other costs or credits. Actual lender terms vary.</p>}
          <p>Ask whether seller financing is available and compare the cash due at closing, monthly payments and any final balloon payment.</p>
          <Link className="county-button county-button-dark" href="/financing">Explore financing options</Link>
        </article>
      </section>

      <section className="county-stats county-shell" aria-label={`${county.name} listing statistics`}>
        <div><span>Available Now</span><strong>{available.length}</strong></div>
        <div><span>Lowest Disclosed Ask</span><strong>{lowest === null ? "Undisclosed" : money(lowest)}</strong></div>
        <div><span>Median Disclosed Ask</span><strong>{medianPrice === null ? "Undisclosed" : money(medianPrice)}</strong></div>
        <div><span>Highest Disclosed Ask</span><strong>{highest === null ? "Undisclosed" : money(highest)}</strong></div>
      </section>

      <CountyMarketDataPanel
        county={county}
        listings={available}
        hasValuationGuide={isCountyValuationGuide(county.slug)}
      />

      

      {businessPackages.length > 0 ? (
        <section className="county-inventory county-business-packages" aria-labelledby="county-business-packages-title">
          <div className="county-shell">
            <div className="county-section-heading">
              <div><span>Separate Business Inventory</span><h2 id="county-business-packages-title">Businesses With Quota Licenses in {county.name}</h2></div>
              <Link href="/businesses-with-quota-licenses">Browse all business + license packages ›</Link>
            </div>
            <p className="county-disclaimer">These are operating-business acquisitions that include a quota liquor license. They are not counted as separately purchasable licenses above.</p>
            {barBusinessPackages.length > 0 ? (
              <p className="county-disclaimer">
                Looking for bars for sale with liquor licenses in {county.name}? FLLM currently tracks{" "}
                {barBusinessPackages.length} bar or bar/restaurant business package
                {barBusinessPackages.length === 1 ? "" : "s"} in this county.{" "}
                <Link href="/businesses-with-quota-licenses/bars">
                  Browse Florida bars for sale with 4COP quota liquor licenses ›
                </Link>
              </p>
            ) : null}
            <div className="business-quota-grid county-business-quota-grid">
              {businessPackages.map((listing) => <BusinessQuotaListingCard key={listing.listingReference} listing={listing} />)}
            </div>
          </div>
        </section>
      ) : null}

      <section className="county-guide county-shell">
        <article>
          <span>County Market Overview</span>
          <h2>Understanding the {county.name} License Market</h2>
          <p>{county.introduction}</p>
          <p>{county.marketOverview}</p>
          {county.slug === "alachua" ? (
            <p>
              Buyers searching for an Alachua County liquor license for sale typically focus on Gainesville, including restaurant, bar, hospitality, and package-store locations serving the University of Florida and the broader county market. Current inventory may include 4COP quota licenses for on-premises or package sales and 3PS quota licenses for package-store sales; the exact privileges depend on the license record and approved premises.
            </p>
          ) : null}
          {county.slug === "lee" ? (
            <p>
              Buyers searching for a Lee County liquor license for sale commonly focus on Fort Myers and Cape Coral, as well as hospitality and package-store locations across the county. Current inventory may include 4COP quota licenses for on-premises or package sales and 3PS quota licenses for package-store sales; the exact privileges depend on the license record and approved premises.
            </p>
          ) : null}
          <p>A quota license is county-specific. A buyer should confirm that the license category fits the proposed use and should separately evaluate the intended premises, zoning, local approvals, liens, purchase documents, and the state transfer process.</p>
          {county.slug === "orange" ? (
            <p>
              Orlando restaurants should also evaluate the local special food service zones created by Florida&apos;s 2018 and 2021 local acts. A qualifying restaurant in a designated area may have a special-license path that differs from buying an Orange County quota asset. <Link href="/florida-liquor-license-news/orlando-special-food-service-liquor-license-hb-1447-hb-1647">Read FLLM&apos;s Orlando special-license law guide ›</Link>
            </p>
          ) : null}
        </article>
        <aside>
          <h3>Transaction checklist</h3>
          <ul>
            <li>Confirm the license number, category, county, and current status.</li>
            <li>Review asking price, deposits, liens, transfer conditions, and closing terms.</li>
            <li>Verify the intended premises and applicable local approvals.</li>
            <li>Use independent legal, tax, and financial professionals.</li>
          </ul>
          <Link href="/listings">Browse Florida liquor licenses for sale ›</Link>
        </aside>
      </section>

      {buyerResource ? (
        <section className="county-local-authority county-shell" aria-labelledby="county-local-authority-title">
          <article>
            <span>Local Premises and Zoning Resources</span>
            <h2 id="county-local-authority-title">{buyerResource.title}</h2>
            <p>{buyerResource.description}</p>
          </article>
          <aside>
            <strong>Official local resources</strong>
            {buyerResource.links.map((resource) => (
              <a key={resource.href} href={resource.href} target="_blank" rel="noopener noreferrer">
                {resource.label} ↗
              </a>
            ))}
            <small>Local approval requirements depend on the proposed premises and use. Confirm requirements directly with the responsible agency.</small>
          </aside>
        </section>
      ) : null}

      <section className="county-cta">
        <div className="county-shell county-cta-grid">
          <div><span>For Buyers</span><h2>Need a license in {county.name}?</h2><p>{available.length ? "Compare asking prices and confirm availability before making an offer." : "Choose the license types and maximum price you want to track."}</p>{buyerAction}</div>
          <div><span>For Sellers and Brokers</span><h2>Have a license to market?</h2><p>Publish the opportunity statewide while keeping confidential information off the public listing card.</p><Link className="county-button county-button-gold" href="/sell-your-license">List Your License</Link></div>
        </div>
      </section>

      <section className="county-faq county-shell">
        <div className="county-section-heading"><div><span>Buyer and Seller Guide</span><h2>{county.name} Liquor-License FAQs</h2></div></div>
        <div className="county-faq-grid">
          {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      {sold.length > 0 && (
        <section className="county-sales county-shell">
          <div className="county-section-heading"><div><span>Market Evidence</span><h2>Recently Sold Listings</h2></div></div>
          <div className="county-sold-grid">
            {sold.map((listing) => <div key={listingKey(listing)}><strong>{listing.priceLabel}</strong><span>{listing.type}</span><em>Sold</em></div>)}
          </div>
        </section>
      )}

      {nearby.length > 0 && (
        <section className="county-nearby county-shell">
          <div className="county-section-heading"><div><span>Nearby Markets</span><h2>Explore Other Florida Counties</h2></div></div>
          <div className="county-nearby-links">
            {nearby.map((item) => <Link key={item.slug} href={`/counties/${item.slug}`}><strong>{item.name}</strong><span>View liquor licenses for sale ›</span></Link>)}
          </div>
        </section>
      )}

      <footer className="county-footer">
        <div className="county-shell"><span>© Florida Liquor License Market</span><nav><Link href="/listings">Listings</Link><Link href="/counties">Counties</Link><Link href="/financing">Financing</Link><Link href="/contact">Contact</Link></nav></div>
      </footer>
    </main>
  );
}
