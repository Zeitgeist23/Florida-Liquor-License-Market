import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FormsSiteHeader from "@/components/FormsSiteHeader";
import styles from "@/app/brokers/list-your-license/broker-listing.module.css";

const siteUrl = "https://www.floridaliquorlicensemarket.com";
const canonicalUrl = `${siteUrl}/sell-your-license/featured`;

export const metadata: Metadata = {
  title: "Featured Self-Directed Liquor License Listing | FLLM",
  description:
    "Request optional Featured placement for an approved Florida liquor-license listing for $14.95 per month, in addition to the $24.95 one-time base listing fee.",
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: canonicalUrl,
    title: "Featured Self-Directed Listing | Florida Liquor License Market",
    description:
      "Receive a Featured badge and priority marketplace placement during the paid upgrade period while remaining the direct seller contact.",
    siteName: "Florida Liquor License Market",
  },
};

const benefits = [
  "Featured badge during the paid upgrade period",
  "Priority marketplace placement during the paid upgrade period",
  "Buyer inquiries directed to the seller",
  "No brokerage representation or FLLM commission",
  "Approved listing continues as Standard when the upgrade ends",
  "Optional $14.95 monthly upgrade; $24.95 one-time base fee",
];

export default function FeaturedSelfDirectedListingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "FLLM Featured Self-Directed Listing",
    provider: {
      "@type": "Organization",
      name: "Florida Liquor License Market",
      url: siteUrl,
    },
    areaServed: { "@type": "State", name: "Florida" },
    offers: {
      "@type": "Offer",
      price: "14.95",
      priceSpecification: { "@type": "UnitPriceSpecification", price: "14.95", priceCurrency: "USD", billingDuration: "P1M" },
      priceCurrency: "USD",
    },
    description:
      "Featured advertising-only marketplace listing for a Florida quota liquor-license seller.",
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c"),
        }}
      />

      <div className={styles.headerWrap}>
        <FormsSiteHeader
          primaryActionHref="#featured-seller-form"
          primaryActionLabel="Request Featured Upgrade"
        />
      </div>

      <section className={styles.hero}>
        <Image
          className={styles.heroImage}
          src="/assets/hero-bar-clean.png"
          alt="Florida hospitality venue"
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroShade} />
        <div className={styles.shell}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <Link href="/sell-your-license">List Your License</Link>
            <span>›</span>
            <strong>Featured Self-Directed</strong>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>Featured Seller Marketplace Listing</span>
              <h1>Give Your Florida Liquor License More Marketplace Visibility</h1>
              <p>
                Remain the direct seller contact while your approved listing receives a Featured badge and priority placement during each paid upgrade period. Monthly billing requires your separate consent.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.goldButton} href="#featured-seller-form">
                  Request Featured Upgrade
                </a>
                <Link className={styles.outlineButton} href="/sell-your-license">
                  View Standard Option
                </Link>
              </div>
              <small>$14.95/month optional upgrade · $24.95 one-time base listing fee</small>
            </div>
            <aside className={styles.priceCard}>
              <span>Featured Self-Directed</span>
              <div className={styles.heroPlans}>
                <div>
                  <b>Featured</b>
                  <strong>$14.95/mo</strong>
                  <small>Priority marketplace placement</small>
                </div>
              </div>
              <ul>
                <li>Featured badge during the paid period</li>
                <li>Priority placement during the paid period</li>
                <li>Continues as Standard if upgrade ends</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.benefitSection}>
        <div className={styles.shell}>
          <div className={styles.sectionHeading}>
            <span>More Visibility, Same Seller Control</span>
            <h2>Featured placement without giving up control of the transaction</h2>
            <p>
              FLLM provides the marketplace advertising. You remain responsible for buyer communications, negotiations, professional advice, transfer documents and closing coordination.
            </p>
          </div>
          <div className={styles.benefitGrid}>
            {benefits.map((benefit) => (
              <article key={benefit}>
                <i>✓</i>
                <p>{benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.formSection} id="featured-seller-form">
        <div className={styles.shell}>
          <div className={styles.formIntro}>
            <span>Featured Upgrade Request</span>
            <h2>Request Featured placement for your approved listing</h2>
            <p>
              Already have an approved listing? Request the optional upgrade using your listing reference. FLLM will confirm eligibility and provide a secure Stripe Checkout link. Your separate $14.95 monthly subscription starts only when you complete that checkout and renews until canceled. The Featured badge and priority placement apply to an approved, currently verified listing during the paid period. Request cancellation by contacting FLLM before the next renewal; the base listing continues under its normal verification rules. No automatic charge or publication results from this request.
            </p>
          </div>
          <div className={styles.heroActions}>
            <a className={styles.goldButton} href="mailto:listings@floridaliquorlicensemarket.com?subject=FLLM%20Featured%20listing%20upgrade%20request&body=Listing%20reference%3A%20%0A%0AI%20would%20like%20details%20on%20the%20optional%20%2414.95%20monthly%20Featured%20upgrade.">Request secure monthly checkout</a>
            <Link className={styles.outlineButton} href="/sell-your-license#listing-options">Create a Standard listing</Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <Image
            src="/assets/brand-footer.svg"
            alt="Florida Liquor License Market"
            width={215}
            height={78}
          />
          <p>
            Self-directed marketplace listings are advertising services only. FLLM does not represent the seller in the transaction and does not provide legal, tax, title or regulatory advice.
          </p>
          <Link href="/contact">Contact FLLM</Link>
        </div>
      </footer>
    </main>
  );
}
