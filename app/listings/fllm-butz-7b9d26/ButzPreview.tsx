import FeaturedThirdPartyBusinessListingPage, {type FeaturedThirdPartyBusinessListingConfig} from "@/components/FeaturedThirdPartyBusinessListingPage";
const links={en:"/listings/fllm-butz-7b9d26",es:"/es/listings/fllm-butz-7b9d26"};
const website="https://trepadvisors.com/our_team/jerry-butz/";
export default function ButzPreview({locale}:{locale:"en"|"es"}){
 const t=(en:string,es:string)=>locale==="es"?es:en;
 const config:FeaturedThirdPartyBusinessListingConfig={
 listingReference:"FLLM-BUTZ",approvalPreview:true,canonicalPath:links[locale],locale,languageAlternates:links,
 county:"Brevard County",countyHref:"/counties/brevard",countyValueHref:"/counties/brevard/liquor-license-value",countyCities:"Melbourne · Cocoa Beach · Titusville · Palm Bay",
 askingPrice:t("Included","Incluida"),askingPriceNumber:0,packagePrice:"$650,000",packagePriceNumber:650000,
 licenseType:"Liquor License Included",licenseClass:"quota",
 businessLabel:t("Historic Bar for Sale","Bar histórico en venta"),businessLabelLinkUrl:website,
 heroSummary:t("Established in 1994, this neighborhood bar has served Florida’s Space Coast for more than three decades. The asking price includes the business assets and Brevard County quota liquor license.","Desde 1994, este bar de barrio ha servido a la comunidad de la Costa Espacial de Florida. El precio incluye los activos del negocio y la licencia de licor de cupo limitado del condado de Brevard."),
 broker:{name:"Jerry Butz",brokerage:"TREP Advisors",email:"jerry@trepadvisors.com",phone:"(321) 427-2155",website,listingUrl:website,photo:"https://trepadvisors.com/wp-content/uploads/2026/07/Jerry-Butz-1.png",credential:t("Director, M&A Services","Director de Fusiones y Adquisiciones")},
 singleExternalLinks:true,sourceListingLinkLabel:t("Visit Jerry at TREP Advisors →","Perfil de Jerry en TREP Advisors →"),
 additionalSellerIntro:t("Experienced staff cover most shifts. The broker reports that the current owner works limited hours.","El equipo cubre la mayoría de los turnos. Según el corredor, el propietario actual trabaja pocas horas."),
 packageIncludes:t("The operating bar, its business assets and the quota license are offered together. The real estate is priced separately at $1,250,000 and is excluded from the $650,000 asking price.","El bar en funcionamiento, sus activos y la licencia se venden juntos. El inmueble se ofrece por separado por $1,250,000 y queda excluido del precio de $650,000."),
 businessMetrics:[[t("Gross Revenue","Ingresos brutos"),"$500,000"],[t("Cash Flow (SDE)","Flujo de caja (SDE)"),"$225,000"],[t("Established","Año de apertura"),"1994"],[t("Real Estate (Separate)","Inmueble (por separado)"),"$1,250,000"],[t("Quota License","Licencia de cupo"),t("Included","Incluida")],[t("Asking Price","Precio de venta"),"$650,000"]].map(([label,value])=>({label,value})),
 opportunitiesHeading:t("Offering highlights","Puntos destacados"),
 opportunities:[t("More than 30 years of continuous local presence.","Más de 30 años de trayectoria local."),t("An experienced team handles most shifts.","Un equipo experimentado cubre la mayoría de los turnos."),t("Buyers can discuss a separate property purchase directly with Jerry Butz.","Los compradores pueden consultar a Jerry Butz sobre la compra del inmueble por separado.")],
 confidentialityText:t("the business name and street address are withheld. Contact Jerry Butz directly for details.","se reservan el nombre del negocio y la dirección. Para más información, contacte directamente a Jerry Butz."),
 sourceDisclosure:t("Financial figures are broker-reported. Confirm the license series, transfer requirements and included assets with the broker before proceeding.","Las cifras provienen del corredor. Confirme la serie de la licencia, los requisitos de transferencia y los activos incluidos con el corredor."),
 countyContext:t("Brevard County spans Florida’s Space Coast. The location of this bar is confidential.","El condado de Brevard abarca la Costa Espacial de Florida. La ubicación de este bar es confidencial.")
 };
 return <FeaturedThirdPartyBusinessListingPage config={config}/>;
}