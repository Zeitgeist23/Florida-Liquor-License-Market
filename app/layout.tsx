import type { Metadata } from "next";
import Script from "next/script";

import AbtDemographicSelects from "@/components/AbtDemographicSelects";
import AbtIncreaseInSeriesSelect from "@/components/AbtIncreaseInSeriesSelect";
import AbtMoralCharacterQuestion from "@/components/AbtMoralCharacterQuestion";
import BrokerAssistanceNavigationEnhancement from "@/components/BrokerAssistanceNavigationEnhancement";
import FinancingAppraisalEnhancement from "@/components/FinancingAppraisalEnhancement";
import GlobalResourcesMenuSync from "@/components/GlobalResourcesMenuSync";
import HeatMapLinkNormalizer from "@/components/HeatMapLinkNormalizer";
import JacksonvilleDuvalSeoEnhancement from "@/components/JacksonvilleDuvalSeoEnhancement";
import LicenseTypeLogoScale from "@/components/LicenseTypeLogoScale";
import LicenseTypesMenuLabelFix from "@/components/LicenseTypesMenuLabelFix";
import ListingDetailAppraisalEnhancement from "@/components/ListingDetailAppraisalEnhancement";
import ListingDetailLicenseHighlightsEnhancement from "@/components/ListingDetailLicenseHighlightsEnhancement";
import ListingDetailOfficialHeader from "@/components/ListingDetailOfficialHeader";
import ListingServiceSeoCluster from "@/components/ListingServiceSeoCluster";
import ListYourLicenseLinkFix from "@/components/ListYourLicenseLinkFix";
import NationalMarketplaceFooterLink from "@/components/NationalMarketplaceFooterLink";
import NewsOfficialShellEnhancement from "@/components/NewsOfficialShellEnhancement";
import SellPageOfficialFooter from "@/components/SellPageOfficialFooter";
import UniversalFaqHoverBehavior from "@/components/UniversalFaqHoverBehavior";

import "./globals.css";
import "./buyer-guide-theme.css";
import "./buyer-guide-buttons.css";
import "./buyer-guide-logo.css";
import "./seller-guide-theme.css";
import "./fllm-seo-theme.css";
import "./fllm-official-template.css";
import "./listings-header-fix.css";
import "./quota-cost-snapshot-fix.css";
import "./license-types-navy-refresh.css";
import "./news-editorial-readability.css";
import "./news-source-readability.css";
import "./seo-authority-enhancements.css";
import "./broker-choice-buttons.css";
import "./county-card-depth.css";
import "./listings/[slug]/exchange-panel.css";
import "./listings/[slug]/official-shell.css";
import "./florida-quota-liquor-license-cost/header-footer-standard.css";
import "./lawrence-moore-premium-badge.css";
import "./fllm-official-header.css";

/* One authoritative listing-card presentation across every FLLM route. */
import "./listings/listings-premium.css";
import "./listings/listings-header-position.css";
import "./listings/listings-map-size.css";
import "./listings/listings-county-links.css";
import "./listings/listings-navy-refresh.css";
import "./listings/listings-card-gold-borders.css";
import "./listings/listings-title-highlight.css";
import "./listings/listings-regression-fix.css";
import "./listings/listings-filter-depth.css";
import "./listings/listings-logo-3pct-lock.css";
import "./listings/listings-conversion-cards.css";
import "./listings/listings-card-overlap-fix.css";
import "./listings/listings-masthead-darker.css";
import "./listings/listings-mobile-header-fix.css";
import "./listings/listings-focused-card.css";
import "./listings/listings-seo-footer.css";
import "./listings/listings-view-button-edge-fix.css";
import "./global-table-row-hover.css";
import "./fllm-official-gold-buttons.css";

const GOOGLE_ANALYTICS_ID = "G-PKP8PXCDWF";
const siteUrl = "https://www.floridaliquorlicensemarket.com";

const marketplaceDescription =
  "Florida Liquor License Market is a specialized statewide marketplace for Florida liquor-license transactions and business-package advertising. FLLM broker-assisted representation is limited to standalone transferable 4COP Quota and 3PS liquor licenses; FLLM does not broker operating businesses.";

const globalStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Florida Liquor License Market",
    url: siteUrl,
    logo: `${siteUrl}/assets/brand-sharp.svg`,
    telephone: "+1-407-589-5522",
    description: marketplaceDescription,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Florida Liquor License Market",
    url: siteUrl,
    description: marketplaceDescription,
    publisher: { "@id": `${siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/#full-service-broker-representation`,
    name: "Full-Service Florida Liquor License Broker-Assisted Representation",
    serviceType: "Florida liquor license broker-assisted representation",
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "State", name: "Florida" },
    url: `${siteUrl}/sell-your-license`,
    description:
      "Owners of standalone transferable 4COP Quota and 3PS liquor licenses can request FLLM broker-assisted representation. FLLM does not broker restaurants, bars, nightclubs, gentlemen's clubs or other operating businesses. Depending on the written license-brokerage agreement, services may include pricing strategy, marketing, buyer communications, negotiation and liquor-license transaction coordination.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Florida Liquor License Market",
  description: marketplaceDescription,
  applicationName: "Florida Liquor License Market",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Florida Liquor License Market",
    url: siteUrl,
    description: marketplaceDescription,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalStructuredData).replaceAll("<", "\\u003c") }}
        />
        <AbtIncreaseInSeriesSelect />
        <AbtDemographicSelects />
        <AbtMoralCharacterQuestion />
        <BrokerAssistanceNavigationEnhancement />
        <ListYourLicenseLinkFix />
        <LicenseTypeLogoScale />
        <LicenseTypesMenuLabelFix />
        <FinancingAppraisalEnhancement />
        <GlobalResourcesMenuSync />
        <HeatMapLinkNormalizer />
        <ListingDetailOfficialHeader />
        <UniversalFaqHoverBehavior />
        {children}
        <NewsOfficialShellEnhancement />
        <ListingDetailLicenseHighlightsEnhancement />
        <ListingDetailAppraisalEnhancement />
        <JacksonvilleDuvalSeoEnhancement />
        <ListingServiceSeoCluster />
        <SellPageOfficialFooter />
        <NationalMarketplaceFooterLink />

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ANALYTICS_ID}');
          `}
        </Script>
        <Script src="/assets/inquiry-alerts.js?v=1" strategy="afterInteractive" />
          <Script src="/assets/buyer-events.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
