import type { Metadata } from "next";

import HomePage from "@/components/HomePage";
import HomeLicenseTypesDropdown from "@/components/HomeLicenseTypesDropdown";
import HomeCarouselAvailableColorFix from "@/components/HomeCarouselAvailableColorFix";
import ListYourLicenseLinkFix from "@/components/ListYourLicenseLinkFix";
import MarketReportAudioPortal from "@/components/MarketReportAudioPortal";
import CareersFooterLink from "@/components/CareersFooterLink";
import { getMarketplaceListings } from "@/lib/listing-store";
import "./home-market-insights.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Florida Liquor License Market | County Prices & Listings",
  description:
    "Explore liquor licenses across Florida’s 67 counties. Compare asking prices, check financing options and contact FLLM for help buying or selling a license.",
  alternates: {
    canonical: "https://www.floridaliquorlicensemarket.com/",
  },
  openGraph: {
    type: "website",
    url: "https://www.floridaliquorlicensemarket.com/",
    title: "Florida Liquor License Market | County Prices & Listings",
    description:
      "Explore liquor licenses across Florida’s 67 counties. Compare asking prices, check financing options and contact FLLM for help buying or selling a license.",
    siteName: "Florida Liquor License Market",
  },
};

export default async function Page() {
  const marketplaceListings = await getMarketplaceListings();

  return (
    <>
      <HomePage marketListings={marketplaceListings} />
      <HomeLicenseTypesDropdown />
      <ListYourLicenseLinkFix />
      <HomeCarouselAvailableColorFix />
      <MarketReportAudioPortal />
      <CareersFooterLink />
    </>
  );
}
