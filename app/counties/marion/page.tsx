import type { Metadata } from "next";
import CountyPage, { generateMetadata as countyMetadata } from "../[slug]/page";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await countyMetadata({ params: Promise.resolve({ slug: "marion" }) });
  return { ...metadata, robots: { index: true, follow: true } };
}

export default function MarionCountyPage() {
  return CountyPage({ params: Promise.resolve({ slug: "marion" }) });
}
