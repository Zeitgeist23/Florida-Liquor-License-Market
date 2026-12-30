import Link from "next/link";
import FloridaCountyMap from "@/components/FloridaCountyMap";
import HeaderNavMenus from "@/components/HeaderNavMenus";

const source = "https://www.bizbuysell.com/business-opportunity/restaurant-and-venue-in-the-heart-of-gainesville/2389408/";
const website = "https://thedooris.red/";

export default function DirectSellerBusinessReviewPage({locale,token}:{locale:"en"|"es";token:string}) {
  const t = (en:string, es:string) => locale === "es" ? es : en;
  const county = t("Alachua County","Condado de Alachua");
  const route = "/owner-review/"+encodeURIComponent(token);
  const facts = [
    [t("Business type","Tipo de negocio"),t("Restaurant & events","Restaurante y eventos")],
    [t("Location","Ubicación"),"Gainesville, FL"],
    [t("Alcohol license series","Serie de licencia"),t("To be confirmed","Por confirmar")],
    [t("Listing status","Estado del anuncio"),t("Owner review","Revisión del propietario")]
  ];
  const metrics = [
    [t("Advertised gross revenue","Ingresos brutos anunciados"),"$400,000"],
    [t("Seller’s discretionary earnings / EBITDA","Beneficio discrecional / EBITDA"),t("Not disclosed","No divulgado")],
    [t("Combined leased space","Superficie arrendada total"),t("15,000 sq ft","15.000 pies²")],
    [t("Monthly rent","Alquiler mensual"),"$16,300"],
    [t("Advertised lease expiration","Vencimiento de contrato anunciado"),t("March 3, 2032","3 de marzo de 2032")],
    [t("Inventory included, reported","Inventario incluido, según anuncio"),"$20,000"],
    [t("FF&E included, reported","Mobiliario y equipo incluidos, según anuncio"),"$300,000"],
    [t("Staff, reported","Personal, según anuncio"),t("3 full-time + 2 contractors","3 a tiempo completo + 2 contratistas")]
  ];
  return (
  <main className="results-page marketplace-listing-page" data-featured-broker-business-listing="true" data-seller-direct="true" data-approval-preview="true" data-owner-review="true" lang={locale}>
    <style>{`
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-kicker{font-size:12px!important;font-weight:900;letter-spacing:.075em;text-transform:uppercase}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-kicker::after{content:none!important;display:none!important}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong{font-size:20px!important;line-height:1.2!important}
        .results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong::before,.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .marketplace-listing-facts>div:nth-child(4)>strong::after{content:none!important;display:none!important}
        .featured-business-package-alert{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 0;color:#d7e2e8;font-size:14px;font-weight:750;line-height:1.45}.package-business-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:17px 0;overflow:visible}.package-business-metric{position:relative!important;display:block!important;min-width:0;min-height:96px;padding:16px!important;overflow:visible!important;border:1px solid rgba(226,165,30,.25);border-radius:8px;background:rgba(4,23,39,.72);color:inherit;text-decoration:none!important;cursor:help;transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease,background .16s ease}.package-business-metric--link{cursor:pointer}.package-business-metric:hover,.package-business-metric:focus-visible{z-index:100!important;transform:translateY(-2px);border-color:rgba(105,214,255,.82);background:rgba(9,38,58,.96);box-shadow:0 11px 24px rgba(0,0,0,.32),0 0 16px rgba(105,214,255,.12);outline:none}.package-business-metric>span:first-child{display:block;color:#69d6ff;font-size:10px;font-weight:900;letter-spacing:.06em;text-transform:uppercase}.package-business-metric>strong{display:block;margin-top:6px;color:#fff;font-size:15px}.package-business-tooltip{position:absolute!important;z-index:120!important;left:12px!important;right:12px!important;top:calc(100% + 8px)!important;bottom:auto!important;display:block!important;padding:11px 12px;border:1px solid rgba(105,214,255,.72);border-radius:7px;background:#071b2d!important;color:#dce8ef!important;box-shadow:0 14px 28px rgba(0,0,0,.42);font-size:12px!important;font-weight:400!important;letter-spacing:0!important;line-height:1.5!important;text-transform:none!important;opacity:0;visibility:hidden;transform:translateY(-5px);pointer-events:auto;transition:opacity .15s ease,visibility .15s ease,transform .15s ease}.package-business-tooltip:before{content:"";position:absolute;left:18px;bottom:100%;border:7px solid transparent;border-bottom-color:rgba(105,214,255,.72)}.package-business-tooltip:after{content:"";position:absolute;left:0;right:0;bottom:100%;height:9px;background:transparent}.package-business-tooltip small{display:block;margin-top:6px;color:#f1a600;font-size:10px;font-weight:900;letter-spacing:.04em;text-transform:uppercase}.package-business-metric:hover .package-business-tooltip,.package-business-metric:focus-visible .package-business-tooltip{opacity:1;visibility:visible;transform:translateY(0)}.results-page.marketplace-listing-page[data-featured-broker-business-listing="true"] .package-business-grid>.package-business-metric>.package-business-tooltip{color:#dce8ef!important;font-weight:400!important}.package-total{margin:18px 0;padding:16px 18px;border-left:4px solid #efa916;background:rgba(239,169,22,.07);color:#cbd6dd;line-height:1.7}.package-total strong{color:#f1b53a}.featured-business-badge-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:0 0 10px}.featured-business-language-switch{display:flex;align-items:center;gap:7px;width:fit-content;margin:0;padding:6px 9px;border:1px solid rgba(105,214,255,.5);border-radius:999px;background:rgba(2,18,31,.72);color:#dce8ef;font-size:10px;font-weight:900;letter-spacing:.06em}.featured-business-language-switch svg{width:14px;height:14px;fill:none;stroke:#69d6ff;stroke-width:1.8}.featured-business-language-switch a{color:#dce8ef!important;text-decoration:none!important}.featured-business-language-switch a:hover,.featured-business-language-switch a:focus-visible{color:#fff!important;outline:none}.featured-business-language-switch [aria-current="page"]{color:#f1a600}.featured-business-language-divider{color:#69808f}
[data-owner-review="true"] .marketplace-listing-broker-badge{display:inline-flex!important}
[data-owner-review="true"] .package-business-metric{cursor:default;min-height:86px}
[data-owner-review="true"] .package-business-metric>strong{font-size:17px}
[data-owner-review="true"] .marketplace-listing-actions a{min-width:180px}
[data-owner-review="true"] .marketplace-listing-broker-contact a{overflow-wrap:anywhere}
[data-owner-review="true"] .marketplace-listing-disclaimer{line-height:1.65}
[data-owner-review="true"] .marketplace-listing-main h3{margin:22px 0 12px;color:#f1b53a;font-size:22px}
[data-owner-review="true"] .marketplace-listing-main p{line-height:1.65}
[data-owner-review="true"] .marketplace-listing-action-card a.marketplace-listing-primary,[data-owner-review="true"] .marketplace-listing-action-card a.marketplace-listing-secondary{display:flex;width:100%;justify-content:center;margin-top:12px;box-sizing:border-box;text-align:center}
@media(max-width:760px){.package-business-grid{grid-template-columns:1fr}}
`}</style>
    <header className="results-header page-shell">
      <Link className="seller-brand" href="/" aria-label="Florida Liquor License Market"><img src="/assets/brand-sharp.svg" alt="Florida Liquor License Market" /></Link>
      <HeaderNavMenus className="primary-nav listings-primary-nav" showContactLink />
    </header>
    <section className="marketplace-listing-hero">
      <div className="marketplace-listing-shell marketplace-listing-hero-grid">
        <div className="marketplace-listing-copy">
          <div className="marketplace-listing-breadcrumbs"><Link href={locale==="es"?"/es/listings":"/listings"}>{t("Business Listings","Anuncios de negocios")}</Link><span>›</span><Link href="/counties/alachua">{county}</Link><span>›</span><strong>2389408</strong></div>
          <div className="featured-business-badge-row">
            <span style={{display:"inline-flex",alignItems:"center",minHeight:27,padding:"0 11px",border:"1px solid #79ddff",borderRadius:5,color:"#fff",background:"linear-gradient(180deg,#22bde9,#087ba5)",boxShadow:"inset 0 1px 0 rgba(255,255,255,.35),0 5px 14px rgba(0,160,210,.18)",fontSize:10,fontWeight:900,letterSpacing:".065em",textTransform:"uppercase"}}>{t("Seller Review Preview","Vista previa del vendedor")}</span>
            <nav className="featured-business-language-switch" aria-label={t("Listing language","Idioma del anuncio")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.1 4.2 6.1 4.2 9S15 17.9 12 21M12 3C9 6.1 7.8 9.1 7.8 12S9 17.9 12 21"/></svg>{locale==="en"?<span aria-current="page">EN</span>:<Link href={route} prefetch={false}>EN</Link>}<span className="featured-business-language-divider">|</span>{locale==="es"?<span aria-current="page">ES</span>:<Link href={"/es"+route} prefetch={false}>ES</Link>}</nav>
          </div>
          <span className="marketplace-listing-kicker">{t("Direct Seller Business Listing","Anuncio de negocio de venta directa")}</span>
          <h1><span className="marketplace-listing-title-line">{county}</span><span className="marketplace-listing-title-line marketplace-listing-title-type">The Red Door &amp; Kairos</span><span className="marketplace-listing-title-line">{t("Restaurant & Event Venue","Restaurante y espacio para eventos")}</span></h1>
          <p className="marketplace-listing-price">$175,000</p>
          <div className="featured-business-package-alert"><span className="featured-business-package-badge">{t("Advertised business asking price","Precio de venta del negocio anunciado")}</span><span>{t("· Owner confirmation pending","· Pendiente de confirmación del propietario")}</span></div>
          <div className="marketplace-listing-availability"><span className="availability-pill">{t("Preview","Vista previa")}</span><span className="marketplace-listing-hero-reference">BizBuySell #2389408</span><span className="marketplace-listing-broker-badge">{t("Seller Direct · Owner Review","Venta directa · Revisión del propietario")}</span></div>
          <p className="marketplace-listing-summary">{t("Restaurant and event venue in the heart of Gainesville, Florida. The original business-sale advertisement reports an equipped restaurant and event space. The owner has discussed one potential operating-partner opening, with at least $75,000 in available capital; this is separate from the advertised business asking price and requires his confirmation. This is a review mockup, not an active FLLM listing.","Restaurante y espacio para eventos en el corazón de Gainesville, Florida. El anuncio original de venta describe un restaurante equipado y un espacio para eventos. El propietario ha comentado la posibilidad de incorporar a un socio operador, con al menos $75,000 de capital disponible; es independiente del precio de venta anunciado y requiere su confirmación. Esta es una vista previa, no un anuncio activo de FLLM.")}</p>
          <div className="marketplace-listing-actions"><a className="marketplace-listing-primary" href="#seller-contact">{t("View Seller Contact","Ver contacto del propietario")}</a><a className="marketplace-listing-secondary" href="#business-details">{t("View Business Details","Ver detalles del negocio")}</a></div>
        </div>
        <div className="marketplace-listing-map" aria-label={t("Alachua County map","Mapa del condado de Alachua")}><FloridaCountyMap county="Alachua County" enlarged/><strong>{county}</strong><span>Gainesville, Florida</span></div>
      </div>
    </section>
    <section id="business-details" className="marketplace-listing-body">
      <div className="marketplace-listing-shell">
        <div className="marketplace-listing-grid">
          <article className="marketplace-listing-main">
            <div className="marketplace-listing-heading"><span>{t("Specific Business Details","Detalles específicos del negocio")}</span><h2>{t("Restaurant & Event Venue in Gainesville","Restaurante y espacio para eventos en Gainesville")}</h2></div>
            <div className="marketplace-listing-facts">{facts.map(([label,value])=><div className="marketplace-listing-education-card" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
            <h3>{t("About The Red Door & Kairos","Sobre The Red Door y Kairos")}</h3>
            <p>{t("The original advertisement presents a Gainesville restaurant and venue with existing facilities and equipment. The Red Door operates a dining and cocktail concept, and Kairos offers event space. The business and operating-partner discussion are subject to the owner’s confirmation, due diligence and agreement.","El anuncio original presenta un restaurante y espacio para eventos en Gainesville con instalaciones y equipamiento existentes. The Red Door ofrece gastronomía y cócteles, y Kairos dispone de un espacio para eventos. La venta del negocio y la posibilidad de incorporar un socio operador están sujetas a confirmación del propietario, diligencia debida y acuerdo.")}</p>
            <div className="package-total"><strong>{t("License clarification required","Se requiere aclarar la licencia")}</strong><br/>{t("Alcohol service is reported, but the exact Florida ABT license series, status, inclusion and transferability have not been verified. No standalone quota license or separate license value is represented.","Se anuncia servicio de bebidas alcohólicas, pero no se han verificado la serie exacta de la licencia ABT de Florida, su estado, inclusión ni transferibilidad. No se anuncia una licencia de cupo independiente ni un valor separado de la licencia.")}</div>
            <div className="marketplace-listing-heading"><span>{t("Seller-advertised business information","Información del negocio anunciada por el vendedor")}</span><h2>{t("Financial & Operating Information","Información financiera y operativa")}</h2></div>
            <div className="package-business-grid">{metrics.map(([label,value])=><div className="package-business-metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
            <p style={{fontSize:13,color:"#a8bdca"}}>{t("All figures are from the original advertisement, not independently audited. Revenue period and allocation, asset valuations, lease terms and current availability require seller confirmation.","Todas las cifras proceden del anuncio original y no han sido auditadas de forma independiente. Se requiere confirmación del vendedor sobre el período y la distribución de ingresos, las valoraciones de activos, el arrendamiento y la disponibilidad actual.")}</p>
            <h3>{t("Original advertisement","Anuncio original")}</h3>
            <p>{t("Review the full business advertisement for the seller’s reported terms and information.","Consulte el anuncio completo para revisar los términos y la información proporcionada por el vendedor.")}</p>
            <div className="marketplace-listing-actions"><a className="marketplace-listing-primary" href={source} target="_blank" rel="noopener noreferrer">{t("View Original BizBuySell Advertisement","Ver anuncio original en BizBuySell")}</a><a className="marketplace-listing-secondary" href={website} target="_blank" rel="noopener noreferrer">{t("Visit The Red Door","Visitar The Red Door")}</a></div>
          </article>
          <aside id="seller-contact" className="marketplace-listing-aside marketplace-listing-aside-broker">
            <div className="marketplace-listing-action-card">
              <span>{t("Direct Seller","Vendedor directo")}</span>
              <div className="marketplace-listing-broker-profile"><h2>Jeff</h2><div className="marketplace-listing-broker-contact"><strong>The Red Door &amp; Kairos</strong><span>{t("Owner contact from original advertisement","Contacto del propietario según el anuncio original")}</span><a href="tel:+13343322523">☎ (334) 332-2523</a></div></div>
              <a className="marketplace-listing-primary" href="tel:+13343322523">{t("Call Seller","Llamar al vendedor")}</a>
              <a className="marketplace-listing-secondary" href={source} target="_blank" rel="noopener noreferrer">{t("View Seller Advertisement","Ver anuncio del vendedor")}</a>
              <p>{t("All inquiries go directly to the seller; FLLM is an advertising platform, not a transaction broker, and does not collect a transaction commission.","Todas las consultas se dirigen al vendedor; FLLM es una plataforma publicitaria, no un intermediario en la transacción, y no cobra comisión por la transacción.")}</p>
            </div>
            <section className="marketplace-listing-action-card"><span>{t("Owner review checklist","Revisión del propietario")}</span><p>{t("Confirm the business price, operating partnership wording, contact details, current financial figures and exact liquor license class before approving publication. Any financing or equity arrangement requires separate independent professional review.","Confirme el precio del negocio, el texto sobre la incorporación de un socio operador, los datos de contacto, las cifras financieras y la clase exacta de licencia antes de aprobar la publicación. Cualquier acuerdo de financiación o participación requiere revisión profesional independiente.")}</p></section>
          </aside>
        </div>
        <div className="marketplace-listing-disclaimer">{t("Preview for owner approval only. This page is not an offer of securities, an investment recommendation or a live marketplace listing. Florida Liquor License Market does not verify business performance, license status, availability or transaction terms. Independent legal, tax, financial, licensing and regulatory review is recommended.","Vista previa únicamente para aprobación del propietario. Esta página no constituye una oferta de valores, una recomendación de inversión ni un anuncio activo. Florida Liquor License Market no verifica el rendimiento del negocio, estado de licencia, disponibilidad ni términos de la transacción. Se recomienda revisión jurídica, fiscal, financiera, de licencias y regulatoria independiente.")}</div>
      </div>
    </section>
  </main>
  );
}
