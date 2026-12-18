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
 heroSummary:t("Established in 1994, this neighborhood bar has served Florida’s Space Coast for more than three decades. The price includes a Brevard County quota liquor license valued at $450,000, furnishings, equipment and inventory.","Desde 1994, este bar de barrio ha servido a la comunidad de la Costa Espacial de Florida. El precio incluye una licencia de licor de cupo limitado del condado de Brevard valorada en $450,000, además del mobiliario, los equipos y el inventario."),
 broker:{name:"Jerry Butz",brokerage:"TREP Advisors",email:"jerry@trepadvisors.com",phone:"(321) 427-2155",website,listingUrl:website,photo:"https://trepadvisors.com/wp-content/uploads/2026/07/Jerry-Butz-1.png",credential:t("Director, M&A Services","Director de Fusiones y Adquisiciones")},
 singleExternalLinks:true,sourceListingLinkLabel:t("Visit Jerry at TREP Advisors →","Perfil de Jerry en TREP Advisors →"),
 additionalSellerIntro:t("Experienced staff cover most shifts. The current owner works limited hours.","El equipo cubre la mayoría de los turnos. El propietario actual trabaja pocas horas."),
 packageIncludes:t("The sale includes a Brevard County quota liquor license valued at $450,000 and furniture, fixtures and equipment valued at $150,000. Together, those assets total $600,000. Inventory valued at $20,000 in November 2025 is also included.","La venta incluye una licencia de licor de cupo limitado del condado de Brevard valorada en $450,000 y mobiliario, instalaciones y equipos valorados en $150,000. En conjunto, estos activos suman $600,000. También se incluye el inventario valorado en $20,000 en noviembre de 2025."),
 businessMetrics:[
 [t("Gross Revenue","Ingresos brutos"),"$500,000"],
 [t("Cash Flow (SDE)","Flujo de caja (SDE)"),"$225,000"],
 [t("Asking Price","Precio de venta"),"$650,000"],
 [t("Established","Año de apertura"),"1994"],
 [t("Quota License Value","Valor de la licencia"),"$450,000"],
 [t("Furniture, Fixtures & Equipment","Mobiliario, instalaciones y equipos"),"$150,000"],
 [t("License + FF&E","Licencia + mobiliario y equipos"),"$600,000"],
 [t("Inventory · Nov 2025","Inventario · nov. 2025"),"$20,000"],
 [t("Employees","Empleados"),t("5 full-time","5 a tiempo completo")],
 [t("Reason for Selling","Motivo de venta"),t("Retirement","Jubilación")],
 [t("Building Size","Superficie del edificio"),t("10,000 sq ft","10,000 pies²")],
 [t("Real Estate · Owned","Inmueble en propiedad"),t("$1,250,000 separately","$1,250,000 por separado")]
 ].map(([label,value])=>({label,value})),
 opportunitiesHeading:t("Offering highlights","Puntos destacados"),
 opportunities:[t("The bar has served the community since 1994. The owner is retiring.","El bar lleva abierto desde 1994. El propietario se jubila."),t("Five full-time employees cover most shifts, allowing the owner to work limited hours.","Cinco empleados a tiempo completo cubren la mayoría de los turnos, lo que permite al propietario trabajar pocas horas."),t("The seller owns the 10,000-square-foot building. The real estate is excluded from the business price and available separately for $1,250,000.","El edificio de 10,000 pies cuadrados pertenece al vendedor. El inmueble queda excluido del precio del negocio y se ofrece por separado por $1,250,000.")],
 confidentialityText:t("the business name and street address are withheld. Contact Jerry Butz directly for details.","se reservan el nombre del negocio y la dirección. Para más información, contacte directamente a Jerry Butz."),
 sourceDisclosure:t("Verify the financial figures, license series, transfer requirements and included assets before purchase.","Antes de comprar, verifique las cifras financieras, la serie de la licencia, los requisitos de transferencia y los activos incluidos."),
 countyContext:t("Brevard County spans Florida’s Space Coast. The location of this bar is confidential.","El condado de Brevard abarca la Costa Espacial de Florida. La ubicación de este bar es confidencial.")
 };
 return <FeaturedThirdPartyBusinessListingPage config={config}/>;
}