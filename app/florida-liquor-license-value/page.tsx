import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FormsSiteHeader from "@/components/FormsSiteHeader";
import LiquorLicenseValueEstimator from "@/components/LiquorLicenseValueEstimator";
import UprightFourCopText from "@/components/UprightFourCopText";
import { countyValuationGuideHref, countyValuationGuideSlugs } from "@/data/county-valuation-guides";
import { getCountyBySlug } from "@/data/florida-counties";
import "@/app/resources/forms/abt-forms.css";
import "@/app/fllm-official-template.css";
import "./value-page.css";
import "./value-explainer-enhancement.css";

const siteUrl = "https://www.floridaliquorlicensemarket.com";
const canonicalUrl = `${siteUrl}/florida-liquor-license-value`;
const majorCountyValueGuides = countyValuationGuideSlugs
  .map((slug) => getCountyBySlug(slug))
  .filter((county): county is NonNullable<typeof county> => Boolean(county));

export const metadata: Metadata = {
  title: "What Is My Florida Liquor License Worth? | County Values",
  description:
    "Estimate a 4COP or 3PS license’s value using disclosed asking prices in your county. Compare similar listings and request a valuation from FLLM.",
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: canonicalUrl,
    title: "What Is My Florida Liquor License Worth? | County Values",
    description: "Estimate a 4COP or 3PS license’s value using disclosed asking prices in your county. Compare similar listings and request a valuation from FLLM.",
    siteName: "Florida Liquor License Market",
  },
};

const faqs = [
  {
    question: "How do you value a Florida 4COP quota liquor license?",
    answer:
      "A Florida 4COP quota liquor license is valued within its county market by examining current supply and buyer demand, disclosed same-county asking-price comparables, available verified closed transactions, license status and transferability, liens or other encumbrances, transaction terms and relevant population or hospitality-market trends. Because Florida liquor-license sales occur in a thin privately negotiated market, asking prices are evidence rather than confirmed sale prices and should be reconciled with any verifiable transaction data.",
  },
  {
    question: "How much is my Florida liquor license worth?",
    answer:
      "There is no single statewide value. Florida quota-license pricing varies by county, license type, current supply, buyer demand, seller timing and transaction terms. FLLM uses disclosed active asking-price comparables to provide a current market range.",
  },
  {
    question: "Is the FLLM market estimate a formal appraisal?",
    answer:
      "No. The free estimate and $195 preliminary market report are not formal appraisals. FLLM separately offers a $995 lender-oriented quota-license appraisal with subject-license research, same-county 3PS and 4COP evidence, available verified recent sales, regulatory conversion analysis, exhibits and a reconciled value conclusion. The receiving institution determines its acceptance and credential requirements.",
  },
  {
    question: "Why does liquor-license value vary by Florida county?",
    answer:
      "Quota licenses are county-specific, so supply and buyer demand differ from one county to another. County-level comparables are therefore more useful than a single statewide number.",
  },
];

export default function FloridaLiquorLicenseValuePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Florida Liquor License Value: How Much Is My License Worth?",
      url: canonicalUrl,
      description: "Florida liquor-license market pricing guidance using current asking-price comparables by county and license type.",
      isPartOf: { "@type": "WebSite", name: "Florida Liquor License Market", url: siteUrl },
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

  return (
    <main className="license-value-page fllm-official-page" data-fllm-template="county-v1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }} />

      <div className="abt-header-wrap">
        <FormsSiteHeader primaryActionHref="/sell-your-license" primaryActionLabel="List Your License" />
      </div>

      <section className="value-hero">
        <div className="page-shell">
          <nav className="value-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>›</span><strong>Florida Liquor License Value</strong>
          </nav>
          <span className="value-eyebrow">Florida Quota License Market Value</span>
          <h1>Florida Liquor License Value: How Much Is My License Worth?</h1>
          <p>
            Estimate a current market range from disclosed asking-price comparables for the same Florida county and quota-license category.
          </p>
          <div className="value-hero-actions">
            <a href="#estimate">Calculate My Market Range</a>
            <Link href="/listings">Browse Current Listings</Link>
          </div>
        </div>
      </section>

      <section className="value-explainer page-shell">
        <article>
          <span>What this page owns</span>
          <h2>Current market value and “what is my license worth?”</h2>
          <p>
            FLLM compares current disclosed asking prices by county and license type. Asking prices are marketplace evidence, not verified closing prices, and the result is guidance rather than a guaranteed valuation.
          </p>
          <p>
            Buying rather than valuing a specific license? Compare <Link href="/florida-quota-liquor-license-cost">Florida liquor license cost by county</Link> using current disclosed <UprightFourCopText text="4COP" /> and 3PS asking-price data.
          </p>
        </article>
        <aside className="value-appraisal-snapshot">
          <strong>Need a lender-oriented formal appraisal?</strong>
          <div className="value-appraisal-snapshot-panel">
            <Image
              className="value-appraisal-books"
              src="/assets/fllm-formal-appraisal-preview-v1.webp"
              alt="FLLM formal Florida quota liquor license appraisal books"
              width={560}
              height={360}
            />
            <p>The separate $995 FLLM appraisal covers one identified license, same-county 3PS and <UprightFourCopText text="4COP" /> market evidence, available verified recent transactions, conversion analysis and supporting exhibits.</p>
            <Link href="/florida-liquor-license-appraisal#order-form">Review or order the formal appraisal →</Link>
          </div>
        </aside>
      </section>

      <section className="value-factors page-shell" aria-labelledby="four-cop-valuation-title">
        <div className="value-heading">
          <span><UprightFourCopText text="4COP Valuation Guide" /></span>
          <h2 id="four-cop-valuation-title"><UprightFourCopText text="How to value a Florida 4COP quota liquor license" /></h2>
          <p className="value-fourcop-summary">
            A Florida <UprightFourCopText text="4COP" /> quota liquor license is valued primarily within its county market. A defensible analysis considers current supply and buyer demand, disclosed same-county asking-price comparables, available verified closed transactions, license status and transferability, liens or other encumbrances, transaction terms, and relevant population or hospitality-market trends. Because Florida liquor-license sales occur in a <strong>thin privately negotiated market</strong>, asking prices are useful market evidence but are not verified closing prices unless independently confirmed.
          </p>
        </div>
        <div className="value-factor-grid">
          <article>
            <strong>County market</strong>
            <p>Quota licenses are county-specific. Available supply, active buyer demand, hospitality activity and population trends can produce materially different values from one Florida county to another.</p>
          </article>
          <article>
            <strong>Comparable evidence</strong>
            <p>Current disclosed asking prices help establish a market range. Available verified transactions deserve separate consideration because an advertised asking price does not prove the price at which a license closed.</p>
          </article>
          <article>
            <strong>License condition</strong>
            <p>Series, active or inactive status, transferability, renewal standing, approved county, regulatory history and the ability to complete an intended transfer or change can affect marketability.</p>
          </article>
          <article>
            <strong>Liens and terms</strong>
            <p>Recorded liens, tax issues, other encumbrances, seller-financing terms, closing timing and transaction contingencies may affect the value and risk of the license interest being analyzed.</p>
          </article>
        </div>
      </section>

      <div id="estimate" className="value-estimator-wrap">
        <LiquorLicenseValueEstimator />
      </div>

      <section className="value-market-links">
        <div className="page-shell">
          <span>Related market pages</span>
          <h2>Compare current Florida liquor-license opportunities</h2>
          <div className="value-link-grid">
            <Link href="/listings"><strong>Florida Liquor Licenses for Sale</strong><small>Browse current statewide marketplace inventory</small></Link>
            <Link href="/florida-4cop-liquor-license-for-sale"><strong><UprightFourCopText text="Florida 4COP Licenses for Sale" /></strong><small><UprightFourCopText text="Compare current 4COP opportunities" /></small></Link>
            <Link href="/florida-3ps-liquor-license-for-sale"><strong>Florida 3PS Licenses for Sale</strong><small>Compare current package-store opportunities</small></Link>
            <Link href="/counties"><strong>Florida Liquor Licenses by County</strong><small>Browse all 67 county markets and current data</small></Link>
            <Link href="/florida-liquor-license-appraisal"><strong>Formal Appraisal — $995</strong><small>Order a separate lender-oriented, license-specific valuation</small></Link>
          </div>
        </div>
      </section>

      <section className="value-county-guides page-shell">
        <div className="value-heading">
          <span>County Value Guides</span>
          <h2>Liquor-license value evidence in major Florida counties</h2>
          <p>Open a county-specific guide for disclosed asking-price ranges and current comparable listings.</p>
        </div>
        <div className="value-county-guide-grid">
          {majorCountyValueGuides.map((county) => (
            <Link key={county.slug} href={countyValuationGuideHref(county.slug)}>
              <strong>{county.name}</strong>
              <span>{county.primaryCities.slice(0, 3).join(" · ")}</span>
              <small>View current value evidence ›</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="value-faq page-shell">
        <div className="value-heading"><span>Market Value Questions</span><h2>Florida liquor-license value FAQs</h2></div>
        <div className="value-faq-grid">
          {faqs.map((faq) => <details key={faq.question}><summary><UprightFourCopText text={faq.question} /></summary><p><UprightFourCopText text={faq.answer} /></p></details>)}
        </div>
      </section>

      <section className="value-final-cta">
        <div className="page-shell">
          <div><span>Ready to test the market?</span><h2>List your Florida liquor license for sale</h2><p>Use current market evidence as a starting point, then create a self-directed listing or request broker-assisted support.</p></div>
          <Link href="/sell-your-license">List My Florida Liquor License</Link>
        </div>
      </section>

      <footer className="directory-footer">
        <div className="directory-shell">
          <div className="directory-footer-brand">
            <Link href="/" aria-label="Florida Liquor License Market home">
              <Image src="/assets/brand-sharp.svg" alt="Florida Liquor License Market" width={130} height={53} />
            </Link>
            <span>© Florida Liquor License Market</span>
          </div>
          <nav aria-label="Footer navigation"><Link href="/">Home</Link><Link href="/florida-4cop-liquor-license-for-sale"><UprightFourCopText text="4COP" /></Link><Link href="/florida-3ps-liquor-license-for-sale">3PS</Link><Link href="/listings">Listings</Link><Link href="/contact">Contact</Link></nav>
        </div>
      </footer>
    </main>
  );
}