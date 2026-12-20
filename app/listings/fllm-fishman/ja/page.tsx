import {isPublished} from "@/lib/fishman-publication";
import type { Metadata } from "next";

import FeaturedThirdPartyBusinessListingPage from "@/components/FeaturedThirdPartyBusinessListingPage";
import type { FeaturedThirdPartyBusinessListingConfig } from "@/components/FeaturedThirdPartyBusinessListingPage";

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
const preview: Metadata = {
  "title": "ボカラトンの日本料理店・2COPビール・ワイン免許付き｜確認用",
  "description": "仲介担当者確認用。オーナー経営の寿司店。店内52席に加え、テラス席と設備の整った業務用厨房があります。希望価格170,000米ドルには設備と在庫が含まれます。",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
      "ja": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
      "zh-Hans": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh"
    }
  },
  "openGraph": {
    "title": "ボカラトンの日本料理店・2COPビール・ワイン免許付き｜確認用",
    "description": "仲介担当者確認用。オーナー経営の寿司店。店内52席に加え、テラス席と設備の整った業務用厨房があります。希望価格170,000米ドルには設備と在庫が含まれます。",
    "url": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
    "images": [
      "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg"
    ]
  }
};

const config: FeaturedThirdPartyBusinessListingConfig = {
  "listingReference": "FLLM-FISHMAN",
  "canonicalPath": "/listings/fllm-fishman/ja",
  "locale": "ja",
  "languageAlternates": {
    "en": "/listings/fllm-fishman",
    "es": "/es/listings/fllm-fishman",
    "ja": "/listings/fllm-fishman/ja",
    "zh": "/listings/fllm-fishman/zh"
  },
  "county": "Palm Beach County",
  "countyHref": "/counties/palm-beach",
  "countyValueHref": "/counties/palm-beach/liquor-license-value",
  "countyCities": "ウェストパームビーチ・ボカラトン・デルレイビーチ・ジュピター",
  "askingPrice": "価格に含む",
  "askingPriceNumber": 0,
  "packagePrice": "$170,000",
  "packagePriceNumber": 170000,
  "licenseType": "2COP Beer & Wine",
  "licenseClass": "2cop",
  "approvalPreview": true,
  "brokerBeerWinePreview": true,
  "ndaHref": "/listings/fllm-fishman/nda?lang=ja",
  "showPreviewFinancingCalculator": true,
  "singleExternalLinks": true,
  "businessLabel": "ボカラトンの日本料理店",
  "businessLabelLinkUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
  "heroSummary": "オーナー経営の寿司店。店内52席に加え、テラス席と設備の整った業務用厨房があります。希望価格170,000米ドルには設備と在庫が含まれます。",
  "broker": {
    "name": "Hanna Fishman",
    "brokerage": "VR Business Brokers · Boca Raton",
    "phone": "(561) 528-1433",
    "email": "hanna@vrbocaraton.com",
    "website": "https://vrbocaraton.com/our-team/",
    "listingUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
    "photo": "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg",
    "credential": "事業売買仲介担当者"
  },
  "additionalSellerIntro": "ボカラトンのショッピングセンターにあるこの区画では、2006年から日本料理店が営業しています。現オーナーは2026年に経営を引き継ぎました。オーナーを含む6人のチームが店内とテラスで寿司、刺身、創作巻き寿司を提供しています。持ち帰りのほか、Uber EatsとDoorDashの配達にも対応しています。",
  "packageIncludes": "掲載資産の合計は230,500米ドルです。内訳は家具・什器・設備193,000米ドル、賃借店舗の内装・改良費30,000米ドル、在庫7,500米ドルで、すべて希望価格に含まれます。これらは売却広告上の見積額であり、第三者による鑑定額ではありません。不動産は売却対象外です。",
  "businessMetrics": [
    {
      "label": "頭金",
      "value": "$170,000",
      "description": "頭金は希望価格の全額です。売主による融資の提示はありません。"
    },
    {
      "label": "掲載資産合計",
      "value": "$230,500",
      "description": "以下の3項目の合計です。"
    },
    {
      "label": "家具・什器・設備",
      "value": "$193,000",
      "description": "売却価格に含まれます。"
    },
    {
      "label": "店舗改良費",
      "value": "$30,000",
      "description": "契約上、譲渡できる造作の範囲をご確認ください。"
    },
    {
      "label": "在庫",
      "value": "$7,500",
      "description": "引き渡し時に実際の数量をご確認ください。"
    },
    {
      "label": "月額賃料総額",
      "value": "$5,933.60",
      "description": "毎月の店舗使用料の総額です。"
    },
    {
      "label": "賃貸借契約満了日",
      "value": "2031年4月30日"
    },
    {
      "label": "店舗面積",
      "value": "1,492平方フィート"
    },
    {
      "label": "店内座席数",
      "value": "52席",
      "description": "テラス席は別にあります。"
    },
    {
      "label": "運営人数",
      "value": "6人",
      "description": "店舗で働くオーナーを含みます。譲渡後の厨房の人員体制はHannaにご確認ください。"
    },
    {
      "label": "日本料理店の営業開始年",
      "value": "2006年"
    },
    {
      "label": "現オーナーの経営開始年",
      "value": "2026年"
    },
    {
      "label": "営業日数",
      "value": "週6日"
    },
    {
      "label": "引き継ぎ研修",
      "value": "2週間"
    }
  ],
  "opportunitiesHeading": "譲渡のポイント",
  "opportunities": [
    "厨房には業務用の排気フードとグリーストラップが設置されています。",
    "営業時間は日・月・火・木曜が11:30～21:30、金・土曜が11:30～22:00です。水曜は定休日です。",
    "賃貸借契約は2031年4月30日までです。買付申し込み前に、契約の譲渡・更新条件をHannaにご確認ください。",
    "売却理由は転居です。現オーナーが担っている調理業務と、買主が引き継ぐシフトをHannaにご確認ください。"
  ],
  "transitionText": "売主が追加料金なしで2週間の引き継ぎ研修を行います。",
  "confidentialityText": "非公開資料の請求には上のリンクから秘密保持契約に署名してください。見学は必ずHanna Fishmanを通してご予約ください。",
  "sourceDisclosure": "BBF-1256-47526 · 決済前に設備一覧、在庫、固定造作の所有権をご確認ください。",
  "countyContext": "ボカラトンはパームビーチ郡南部のデルレイビーチとブロワード郡境の間にあります。この立地では、平日の昼の客数と夜間・週末の注文状況を比較すると参考になります。"
};

export async function generateMetadata():Promise<Metadata>{
  if(!await isPublished()) return preview;
  const title="ボカラトンの日本料理店・2COPビール・ワイン免許付き | FLLM";
  return {...preview,title,description:config.heroSummary,robots:{index:true,follow:true},openGraph:{...preview.openGraph,title,description:config.heroSummary}};
}
export default async function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={{...config,approvalPreview:!(await isPublished())}} />;
}
