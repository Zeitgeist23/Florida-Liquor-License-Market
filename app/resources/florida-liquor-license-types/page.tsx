import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FormsSiteHeader from "@/components/FormsSiteHeader";
import QuotaSiteRequirementCards from "@/components/QuotaSiteRequirementCards";
import "../forms/abt-forms.css";
import "./florida-liquor-license-types.css";

export const metadata: Metadata = {
  title: "Florida Liquor License Types | 2COP vs. 4COP, 3PS & SRX",
  description:
    "Which Florida license fits your business? Compare beer and wine, full liquor and package sales for restaurants, bars and retail stores.",
  alternates: {
    canonical: "https://www.floridaliquorlicensemarket.com/resources/florida-liquor-license-types",
  },
  openGraph: {
    title: "Florida Liquor License Types | 2COP vs. 4COP, 3PS & SRX",
    description:
      "Which Florida license fits your business? Compare beer and wine, full liquor and package sales for restaurants, bars and retail stores.",
    type: "article",
    url: "https://www.floridaliquorlicensemarket.com/resources/florida-liquor-license-types",
  },
};

const commonLicenses = [
  {
    series: "1APS",
    category: "Package sales",
    products: "Beer",
    sales: "Sealed containers for off-premises consumption only.",
    availability: "Non-quota; annual fee varies by county population.",
    typicalUse: "Convenience stores and other qualifying retailers selling beer to go.",
  },
  {
    series: "2APS",
    category: "Package sales",
    products: "Beer and wine",
    sales: "Sealed containers for off-premises consumption only.",
    availability: "Non-quota; annual fee varies by county population.",
    typicalUse: "Grocery, convenience, specialty food, and wine retailers.",
  },
  {
    series: "1COP",
    category: "Consumption on premises",
    products: "Beer",
    sales: "By the drink or sealed containers for consumption on or off premises.",
    availability: "Non-quota; annual fee varies by county population.",
    typicalUse: "Beer-focused bars, taprooms, and qualifying food-service businesses.",
  },
  {
    series: "2COP",
    category: "Consumption on premises",
    products: "Beer and wine",
    sales: "By the drink or sealed containers for consumption on or off premises.",
    availability: "Non-quota; annual fee varies by county population.",
    typicalUse: "Restaurants, wine bars, cafés, and beer-and-wine venues.",
  },
  {
    series: "3PS family",
    category: "Quota liquor store / package sales",
    products: "Beer, wine, and liquor",
    sales: "Package sales for off-premises consumption.",
    availability: "County-limited quota license; series may appear as 3DPS, 3CPS, 3BPS, 3APS, or 3PS based on county population.",
    typicalUse: "Liquor stores and package stores, including stand-alone shops and dedicated liquor-store locations operated by qualifying retailers.",
    emphasized: true,
  },
  {
    series: "4COP family",
    category: "Quota bar / restaurant / nightclub",
    products: "Beer, wine, and liquor",
    sales: "By the drink or sealed containers for consumption on or off premises.",
    availability: "County-limited quota license; series may appear as 8COP, 7COP, 6COP, 5COP, or 4COP based on county population.",
    typicalUse: "Bars, taverns, cocktail lounges, nightclubs, full-liquor restaurants, and other approved hospitality venues.",
    emphasized: true,
  },
];

const specialtyLicenses = [
  {
    series: "4COP-SFS / SRX",
    name: "Special Restaurant License",
    description:
      "Full beer, wine, and liquor service for a qualifying restaurant. DBPR's current guidance requires at least 51% of gross food-and-beverage revenue from food and nonalcoholic beverages, together with other restaurant qualifications. It is tied to the qualifying restaurant and is not a general quota license.",
  },
  {
    series: "13CT",
    name: "Caterer",
    description:
      "Beer, wine, and liquor by the drink at catered events where the licensed caterer also provides prepared food. Event-level food and nonalcoholic-revenue requirements apply.",
  },
  {
    series: "S / SH / SHQM",
    name: "Special Hotel or Motel",
    description:
      "Full alcoholic-beverage privileges for qualifying lodging establishments. Room, revenue, historic-property, ownership, location, and renewal conditions depend on the particular class.",
  },
  {
    series: "SBX and related classes",
    name: "Bowling, Civic, Airport and Facility Licenses",
    description:
      "Special full-liquor licenses available only to qualifying facilities such as bowling alleys, civic centers, airport lounges, and certain other statutorily authorized locations.",
  },
  {
    series: "11C / 11CG and related classes",
    name: "Club Licenses",
    description:
      "Full alcoholic-beverage privileges for qualifying clubs, lodges, veterans' organizations, golf clubs, and similar organizations, generally for members and eligible guests under the applicable class requirements.",
  },
  {
    series: "EVNT / 11PA and related classes",
    name: "Event and Performing-Arts Facilities",
    description:
      "Licenses for qualifying event centers, theaters, performing-arts organizations, fairs, and expositions. Privileges and operating restrictions depend on the facility and statutory class.",
  },
  {
    series: "ODP / SSL",
    name: "Temporary or Special Sales Permits",
    description:
      "Short-duration permissions for eligible nonprofit, civic, charitable, municipal, county, or other qualifying events. These are permits rather than general transferable retail licenses.",
  },
  {
    series: "AMW / CMB / DD / DD(CD)",
    name: "Manufacturing Licenses",
    description:
      "Authorize qualifying wine, malt-beverage, distilled-spirit, or craft-distillery production. Wholesale distribution and direct consumer privileges depend on the exact class and statute.",
  },
  {
    series: "KLD / JDBW / IMPR and related classes",
    name: "Distributor and Importer Licenses",
    description:
      "Authorize qualifying wholesale distribution or importation within Florida's regulated three-tier system. These are supply-chain licenses rather than consumer-facing retail licenses.",
  },
];

function StraightenLicenseNumerals({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\d)/g).map((part, index) =>
        /^\d$/.test(part) ? (
          <span className="license-types-straight-numeral" key={`${part}-${index}`}>{part}</span>
        ) : (
          part
        ),
      )}
    </>
  );
}

const frequentlyAskedQuestions = [
  {
    question: "What is a Florida liquor license?",
    answer:
      "A Florida liquor license is an authorization administered by the Florida Department of Business and Professional Regulation's Division of Alcoholic Beverages and Tobacco. For an approved licensee and premises, it identifies which alcoholic beverages may be sold, whether they may be sold by the drink or in sealed containers, and whether consumption may occur on or away from the premises. The exact privileges depend on the license series and applicable state and local approvals.",
  },
  {
    question: "What is the difference between a 4COP quota license and a 3PS license?",
    answer:
      "A 4COP quota license is commonly used by bars, taverns, cocktail lounges, nightclubs, and full-liquor restaurants, and permits beer, wine, and liquor sales by the drink and in sealed containers within its approved privileges. A 3PS-family quota license is a liquor-store or package-store license for sealed sales consumed away from the licensed premises.",
  },
  {
    question: "Is a 2COP license a quota license?",
    answer:
      "No. A 2COP is a non-quota beer-and-wine license. It can permit sales by the drink and in sealed containers for consumption on or off premises, subject to DBPR approval and applicable local requirements.",
  },
  {
    question: "What is an SRX or 4COP-SFS restaurant license?",
    answer:
      "It is a qualification-based full-liquor license for an eligible restaurant. It is an exception to the county quota system, but the restaurant must continuously satisfy DBPR's food-revenue and other operating requirements.",
  },
  {
    question: "Can a Florida quota liquor license be moved to another county?",
    answer:
      "Florida quota licenses are county-specific. A proposed transfer, relocation, or change in ownership requires DBPR review, and buyers should confirm the exact license status and permitted transaction before closing.",
  },
];

export default function FloridaLiquorLicenseTypesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "What Is a Florida Liquor License? Types, Uses and Requirements",
    description:
      "A plain-English definition of a Florida liquor license and a practical comparison of common Florida alcoholic-beverage license types and specialty categories.",
    dateModified: "2026-08-09",
    mainEntityOfPage: "https://www.floridaliquorlicensemarket.com/resources/florida-liquor-license-types",
    author: {
      "@type": "Organization",
      name: "Florida Liquor License Market",
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: frequentlyAskedQuestions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.floridaliquorlicensemarket.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Florida License Resources",
        item: "https://www.floridaliquorlicensemarket.com/resources/forms",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "What Is a Florida Liquor License?",
        item: "https://www.floridaliquorlicensemarket.com/resources/florida-liquor-license-types",
      },
    ],
  };

  return (
    <main className="license-types-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />
      <div className="abt-header-wrap">
        <FormsSiteHeader />
      </div>

      <section className="license-types-hero">
        <div className="page-shell">
          <nav className="license-types-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <a href="/resources/forms">Resources</a>
            <span>›</span>
            <b>What Is a Florida Liquor License?</b>
          </nav>
          <span className="license-types-eyebrow">Florida licensing explained</span>
          <h1>What Is a Florida Liquor License?</h1>
          <p>
            A Florida liquor license authorizes an approved licensee at an approved premises to sell
            specified alcoholic beverages in the ways permitted by that license series. The license
            type determines whether beer, wine or spirits may be sold, whether sales may be by the
            drink or in sealed containers, and whether consumption may occur on or off the premises.
          </p>
          <div className="license-types-hero-actions">
            <a className="btn btn-gold" href="#common-license-chart">Compare License Types</a>
            <a className="btn btn-outline" href="/listings">Browse Available Licenses</a>
          </div>
        </div>
      </section>

      <section className="license-types-definition page-shell" aria-labelledby="license-definition-title">
        <div className="license-types-definition-mark" aria-hidden="true">FL</div>
        <div>
          <span>Quick answer</span>
          <h2 id="license-definition-title">A Florida liquor license defines what may be sold—and how</h2>
          <p>
            Florida’s Division of Alcoholic Beverages and Tobacco administers alcoholic-beverage
            licenses for qualified people and businesses. Each license is connected to specific
            privileges, an approved premises and ongoing compliance requirements; it is not a general
            permission to sell every type of alcohol in every setting.
          </p>
          <p>
            For example, a <strong>4COP quota license</strong> commonly supports full-liquor service
            in bars, taverns, restaurants and nightclubs, while a <strong>3PS-family quota
            license</strong> is used for sealed package sales by liquor stores. Beer-and-wine and
            qualification-based restaurant licenses have different privileges and requirements.
          </p>
          <a href="#common-license-chart">See the Florida license chart ↓</a>
        </div>
      </section>

      <section className="license-types-intro page-shell" aria-labelledby="license-types-intro-title">
        <div>
          <span>Start with the license privilege</span>
          <h2 id="license-types-intro-title">The series code tells only part of the story</h2>
        </div>
        <p>
          A license must fit the alcoholic beverages sold, where customers will consume them, the
          business or facility operating the premises, and the county. DBPR approval is required,
          and local zoning or other agency approvals may also apply.
        </p>
      </section>

      <section className="license-types-key page-shell" aria-label="Key license distinctions">
        <article>
          <span>APS</span>
          <div>
            <h2>Package sales</h2>
            <p>Sealed alcoholic beverages sold for consumption away from the licensed premises.</p>
          </div>
        </article>
        <article>
          <span>COP</span>
          <div>
            <h2>Consumption on premises</h2>
            <p>Alcoholic beverages sold by the drink, with privileges determined by the series.</p>
          </div>
        </article>
        <article>
          <span>Quota</span>
          <div>
            <h2>County-limited full liquor</h2>
            <p>Full-liquor licenses limited by Florida’s county quota system and transferable only with approval.</p>
          </div>
        </article>
      </section>

      <section className="license-types-population-rule page-shell" aria-labelledby="population-rule-title">
        <div className="license-types-population-number" aria-label="One quota license for every 7,500 county residents">
          <strong>1</strong>
          <span>quota license for each</span>
          <b>7,500</b>
          <span>county residents</span>
        </div>
        <div>
          <span className="license-types-rule-eyebrow">Florida’s statutory quota formula</span>
          <h2 id="population-rule-title">Why 4COP and 3PS quota licenses are limited in number</h2>
          <p>
            Florida Statute §561.20(1) limits the number of quota alcoholic-beverage licenses within
            each county to no more than <strong>one license for every 7,500 residents</strong>. New
            quota-license availability is generally created when the county population increases by
            another 7,500 residents, using the population estimates specified by Florida law.
          </p>
          <p>
            Because the supply is restricted by county population, existing quota licenses can be
            bought and sold in the private market, subject to DBPR approval and applicable transfer,
            location, ownership, and compliance requirements.
          </p>
          <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;Search_String=61.30&amp;SubMenu=1&amp;URL=0500-0599%2F0561%2FSections%2F0561.20.html&amp;mode=View+Statutes" target="_blank" rel="noreferrer">
            Read Florida Statute §561.20 ↗
          </a>
        </div>
      </section>

      <section className="license-types-section page-shell" id="common-license-chart" aria-labelledby="common-license-title">
        <div className="license-types-section-heading">
          <div>
            <span>Common retail vendor licenses</span>
            <h2 id="common-license-title">Florida retail license comparison</h2>
          </div>
          <ul className="license-types-comparison-points" aria-label="Quota series population bands">
            <li>4COP and 3PS are the familiar quota-license series used in Florida’s largest population band.</li>
            <li>5COP–8COP and 3APS–3DPS are the corresponding quota-license series used in lower-population tiers.</li>
          </ul>
        </div>

        <div className="license-types-table-wrap">
          <table className="license-types-table">
            <thead>
              <tr>
                <th scope="col">Series</th>
                <th scope="col">Category</th>
                <th scope="col">Products</th>
                <th scope="col">Permitted sales</th>
                <th scope="col">Availability</th>
                <th scope="col">Common use</th>
              </tr>
            </thead>
            <tbody>
              {commonLicenses.map((license) => (
                <tr className={license.emphasized ? "is-quota" : undefined} key={license.series}>
                  <th scope="row"><span>{license.series}</span></th>
                  <td>{license.category}</td>
                  <td>{license.products}</td>
                  <td>{license.sales}</td>
                  <td>{license.availability}</td>
                  <td>{license.typicalUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="license-types-quota page-shell" aria-labelledby="quota-explainer-title">
        <div className="license-types-quota-intro">
          <span>Which license fits the business model?</span>
          <h2 id="quota-explainer-title">Compare quota licenses with common non-quota alternatives</h2>
          <p>
            Start with how the business actually sells alcohol. 4COP and 3PS are transferable county
            quota-license series, while 2COP and 4COP-SFS / SRX follow different qualification paths.
            The comparison below separates those categories so the food, premises, seating and sales
            rules are easier to understand.
          </p>
        </div>
        <QuotaSiteRequirementCards />
      </section>

      <section className="license-types-section page-shell" id="specialty-license-chart" aria-labelledby="specialty-license-title">
        <div className="license-types-section-heading">
          <div>
            <span>Qualification-based and industry licenses</span>
            <h2 id="specialty-license-title">Specialty license categories</h2>
          </div>
          <p>
            Specialty licenses depend on the operator, premises, facility, revenue mix, event, or
            industry role. They should not be treated as interchangeable with a general quota license.
          </p>
        </div>

        <div className="specialty-license-grid">
          {specialtyLicenses.map((license) => (
            <article key={license.series}>
              <span>{license.series}</span>
              <h3>{license.name}</h3>
              <p>{license.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="license-types-faq page-shell" aria-labelledby="license-types-faq-title">
        <div className="license-types-section-heading">
          <div>
            <span>Buyer and operator questions</span>
            <h2 id="license-types-faq-title">Florida liquor license FAQs</h2>
          </div>
          <p>
            These answers explain the most common distinctions. The exact license, premises, county,
            ownership, and proposed use must still be reviewed before a transaction or application.
          </p>
        </div>
        <div className="license-types-faq-grid">
          {frequentlyAskedQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary><StraightenLicenseNumerals text={question} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="license-types-market-cta page-shell" aria-label="Florida liquor license marketplace">
        <div>
          <span>Ready to use the guide?</span>
          <h2>Find the right Florida liquor license opportunity</h2>
          <p>Browse current quota-license listings or submit a license for confidential marketplace exposure.</p>
        </div>
        <div>
          <a className="btn btn-gold" href="/listings">Browse Licenses</a>
          <a className="btn btn-outline" href="/sell-your-license">List Your License</a>
        </div>
      </section>

      <section className="license-types-sources page-shell" aria-labelledby="license-types-sources-title">
        <div>
          <span>Official reference</span>
          <h2 id="license-types-sources-title">Confirm the exact class before applying or transferring</h2>
          <p>
            License privileges and eligibility can turn on facts not shown in this overview. Use the
            current DBPR materials and obtain qualified professional guidance for a particular premises
            or transaction.
          </p>
        </div>
        <div className="license-types-source-links">
          <a href="https://www2.myfloridalicense.com/abt/rules_statutes/license_types.pdf" target="_blank" rel="noreferrer">
            Official DBPR License Types ↗
          </a>
          <a href="https://www2.myfloridalicense.com/abt/rules_statutes/fee_chart.pdf" target="_blank" rel="noreferrer">
            Official DBPR Fee Chart ↗
          </a>
          <a href="https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&amp;Search_String=61.30&amp;SubMenu=1&amp;URL=0500-0599%2F0561%2FSections%2F0561.20.html&amp;mode=View+Statutes" target="_blank" rel="noreferrer">
            Florida Statute §561.20 — Quota Limit ↗
          </a>
          <a href="/resources/forms">Florida ABT Forms →</a>
          <a href="/license-lookup">Florida Liquor License Lookup →</a>
        </div>
      </section>

      <section className="license-types-disclosure page-shell" aria-label="License types disclaimer">
        <strong>Educational overview—not a licensing determination</strong>
        <p>
          This FLLM chart summarizes selected Florida alcoholic-beverage license categories for general
          educational use. It does not determine eligibility, transferability, zoning compliance, license
          status, permitted conduct, or the approvals required for a particular business. Series labels,
          fees, qualifications, and restrictions can change. Confirm current requirements directly with
          the Florida Division of Alcoholic Beverages and Tobacco and qualified legal, licensing, tax, and
          transaction professionals before relying on a classification.
        </p>
        <small>Official DBPR license materials reviewed August 9, 2026.</small>
      </section>

      <footer className="directory-footer">
        <div className="directory-shell">
          <div className="directory-footer-brand">
            <Link href="/" aria-label="Florida Liquor License Market home">
              <Image src="/assets/brand-sharp.svg" alt="Florida Liquor License Market" width={130} height={53} />
            </Link>
            <span>© Florida Liquor License Market</span>
          </div>
          <nav><Link href="/">Home</Link><Link href="/florida-4cop-liquor-license-for-sale">4COP</Link><Link href="/florida-3ps-liquor-license-for-sale">3PS</Link><Link href="/listings">Listings</Link><Link href="/contact">Contact</Link></nav>
        </div>
      </footer>
    </main>
  );
}
