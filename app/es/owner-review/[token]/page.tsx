import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createHash } from "node:crypto";
import DirectSellerBusinessReviewPage from "@/components/DirectSellerBusinessReviewPage";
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
  title: "Vista previa del propietario | FLLM",
  robots: { index:false, follow:false, noarchive:true, googleBot:{index:false,follow:false,noarchive:true} },
  referrer:"no-referrer"
};
export default async function OwnerReview({params}:{params:Promise<{token:string}>}) {
  const {token} = await params;
  if(createHash("sha256").update(token).digest("hex") !== "82dbdea10141f9b1f64e04c958debc5f92bfa9a06854753bd403efb9e7d1fcb7") notFound();
  return <DirectSellerBusinessReviewPage locale="es" token={token}/>;
}
