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
  "title": "博卡拉顿日本料理店及 2COP 啤酒和葡萄酒许可证 | 经纪人预览",
  "description": "经纪人审核预览。业主自营的寿司店，设有52个室内座位、户外露台和设备齐全的商用厨房。17万美元的要价已包含设备和库存。",
  "robots": {
    "index": false,
    "follow": false
  },
  "alternates": {
    "canonical": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh",
    "languages": {
      "en": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman",
      "es": "https://www.floridaliquorlicensemarket.com/es/listings/fllm-fishman",
      "ja": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/ja",
      "zh-Hans": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh"
    }
  },
  "openGraph": {
    "title": "博卡拉顿日本料理店及 2COP 啤酒和葡萄酒许可证 | 经纪人预览",
    "description": "经纪人审核预览。业主自营的寿司店，设有52个室内座位、户外露台和设备齐全的商用厨房。17万美元的要价已包含设备和库存。",
    "url": "https://www.floridaliquorlicensemarket.com/listings/fllm-fishman/zh",
    "images": [
      "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg"
    ]
  }
};

const config: FeaturedThirdPartyBusinessListingConfig = {
  "listingReference": "FLLM-FISHMAN",
  "canonicalPath": "/listings/fllm-fishman/zh",
  "locale": "zh",
  "languageAlternates": {
    "en": "/listings/fllm-fishman",
    "es": "/es/listings/fllm-fishman",
    "ja": "/listings/fllm-fishman/ja",
    "zh": "/listings/fllm-fishman/zh"
  },
  "county": "Palm Beach County",
  "countyHref": "/counties/palm-beach",
  "countyValueHref": "/counties/palm-beach/liquor-license-value",
  "countyCities": "西棕榈滩 · 博卡拉顿 · 德尔雷比奇 · 朱庇特",
  "askingPrice": "已包含",
  "askingPriceNumber": 0,
  "packagePrice": "$170,000",
  "packagePriceNumber": 170000,
  "licenseType": "2COP Beer & Wine",
  "licenseClass": "2cop",
  "approvalPreview": true,
  "brokerBeerWinePreview": true,
  "ndaHref": "/listings/fllm-fishman/nda?lang=zh",
  "showPreviewFinancingCalculator": true,
  "singleExternalLinks": true,
  "businessLabel": "博卡拉顿日本料理店",
  "businessLabelLinkUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
  "heroSummary": "业主自营的寿司店，设有52个室内座位、户外露台和设备齐全的商用厨房。17万美元的要价已包含设备和库存。",
  "broker": {
    "name": "Hanna Fishman",
    "brokerage": "VR Business Brokers · Boca Raton",
    "phone": "(561) 528-1433",
    "email": "hanna@vrbocaraton.com",
    "website": "https://vrbocaraton.com/our-team/",
    "listingUrl": "https://www.businessbroker.net/business-for-sale/japanese-sushi-restaurant-boca-raton-florida/1020596.aspx",
    "photo": "https://vrbocaraton.com/wp-content/uploads/sites/18/2026/05/IMG_1089-1-wpcf_280x372.jpg",
    "credential": "企业买卖经纪人"
  },
  "additionalSellerIntro": "博卡拉顿这家购物中心的铺位自2006年起一直经营日本料理，现任业主于2026年接手。包括业主在内的六人团队在室内和露台供应寿司、刺身及特色卷物。顾客也可外带或通过 Uber Eats 和 DoorDash 订餐。",
  "packageIncludes": "所列资产合计230,500美元，其中家具、固定装置及设备193,000美元，租赁店面装修及改良30,000美元，库存7,500美元。以上均包含在要价内。金额为挂牌估值，未经独立评估。交易不含房地产。",
  "businessMetrics": [
    {
      "label": "首付款",
      "value": "$170,000",
      "description": "所列首付为全部要价，未提供卖方融资方案。"
    },
    {
      "label": "所列资产总额",
      "value": "$230,500",
      "description": "以下三项资产之和。"
    },
    {
      "label": "家具、装置和设备",
      "value": "$193,000",
      "description": "售价包含家具、固定装置和设备。"
    },
    {
      "label": "租赁店面改良",
      "value": "$30,000",
      "description": "请根据租约确认可随店转让的固定装修。"
    },
    {
      "label": "库存",
      "value": "$7,500",
      "description": "交割时请核实库存数量。"
    },
    {
      "label": "月租总额",
      "value": "$5,933.60",
      "description": "每月使用店面的总费用。"
    },
    {
      "label": "租约到期日",
      "value": "2031年4月30日"
    },
    {
      "label": "店面面积",
      "value": "1,492平方英尺"
    },
    {
      "label": "室内座位",
      "value": "52席",
      "description": "另设露台座位。"
    },
    {
      "label": "团队人数",
      "value": "6人",
      "description": "含参与经营的业主。请与 Hanna 确认交接后的厨房排班。"
    },
    {
      "label": "日本料理经营始于",
      "value": "2006年"
    },
    {
      "label": "现任业主接手年份",
      "value": "2026年"
    },
    {
      "label": "营业天数",
      "value": "每周6天"
    },
    {
      "label": "交接培训",
      "value": "2周"
    }
  ],
  "opportunitiesHeading": "交易要点",
  "opportunities": [
    "厨房已安装商用排烟罩和隔油池。",
    "周日至周二及周四营业时间为11:30至21:30，周五和周六为11:30至22:00，周三休息。",
    "租约至2031年4月30日。报价前请向 Hanna 核实租约转让和续约条件。",
    "业主因搬迁出售餐厅。请向 Hanna 了解业主在厨房承担的工作及买方需接手的班次。"
  ],
  "transitionText": "卖方免费提供两周交接培训。",
  "confidentialityText": "请通过上方链接签署保密协议后申请保密资料。所有看店安排均须经 Hanna Fishman 协调。",
  "sourceDisclosure": "BBF-1256-47526 · 交割前请核实设备清单、库存和固定装修的所有权。",
  "countyContext": "博卡拉顿位于棕榈滩县南部，介于德尔雷比奇和布劳沃德县界之间。评估该店时，可比较工作日午餐客流与晚间、周末订单量。"
};

export async function generateMetadata():Promise<Metadata>{
  if(!await isPublished()) return preview;
  const title="博卡拉顿日本料理店及 2COP 啤酒和葡萄酒许可证 | FLLM";
  return {...preview,title,description:config.heroSummary,robots:{index:true,follow:true},openGraph:{...preview.openGraph,title,description:config.heroSummary}};
}
export default async function FishmanPreview() {
  return <FeaturedThirdPartyBusinessListingPage config={{...config,approvalPreview:!(await isPublished())}} />;
}
