export interface CampaignCategory {
  key: string;
  labelEn: string;
  labelUr: string;
  descEn: string;
}

export const CAMPAIGN_CATEGORIES: CampaignCategory[] = [
  {
    key: "MOBILE_APPS",
    labelEn: "Mobile Applications",
    labelUr: "موبائل ایپس",
    descEn: "App installs, launches, and feature walkthrough shorts.",
  },
  {
    key: "SAAS",
    labelEn: "SaaS Products",
    labelUr: "ساس پروڈکٹس",
    descEn: "Cloud tools, productivity apps, and B2B software explainers.",
  },
  {
    key: "AI_TOOLS",
    labelEn: "AI Tools",
    labelUr: "اے آئی ٹولز",
    descEn: "AI editors, assistants, and workflow automation demos.",
  },
  {
    key: "ECOMMERCE",
    labelEn: "E-Commerce Products",
    labelUr: "ای کامرس پروڈکٹس",
    descEn: "Product launches, unboxings, and seasonal retail reels.",
  },
  {
    key: "DIGITAL_SERVICES",
    labelEn: "Websites & Digital Services",
    labelUr: "ویب سائٹس اور ڈیجیٹل سروسز",
    descEn: "Marketplaces, online courses, and local digital platforms.",
  },
  {
    key: "BRAND_AWARENESS",
    labelEn: "Brand Awareness",
    labelUr: "برانڈ آگاہی",
    descEn: "High-reach awareness videos across TikTok, Reels, and Shorts.",
  },
];

export interface ContentFormatGuide {
  id: number;
  titleEn: string;
  titleUr: string;
  summary: string;
  bestFor: string;
}

export const CONTENT_FORMATS: ContentFormatGuide[] = [
  {
    id: 1,
    titleEn: "Talking to Camera",
    titleUr: "کیمرے کے سامنے بات",
    summary: "Direct, trustworthy recommendation with clear hook in the first 2 seconds.",
    bestFor: "SaaS, Apps, Education",
  },
  {
    id: 2,
    titleEn: "Faceless Video Promotion",
    titleUr: "بغیر چہرے کی ویڈیو",
    summary: "Voiceover + clean B-roll, captions, and visual callouts — ideal for new creators.",
    bestFor: "AI Tools, Brand Awareness",
  },
  {
    id: 3,
    titleEn: "Reposting Approved Content",
    titleUr: "منظور شدہ مواد دوبارہ پوسٹ",
    summary: "Publish the Advertiser's official MP4 creative with required caption and #AP tag.",
    bestFor: "Retail, Fast Campaigns",
  },
  {
    id: 4,
    titleEn: "Scenario-Based Videos",
    titleUr: "منظر نامے والی ویڈیوز",
    summary: "Show a relatable everyday problem and solve it with the promoted product.",
    bestFor: "E-Commerce, Mobile Apps",
  },
  {
    id: 5,
    titleEn: "Product Demonstrations",
    titleUr: "پروڈکٹ ڈیمونسٹریشن",
    summary: "Hands-on walkthrough highlighting 2–3 clear features and a clean CTA.",
    bestFor: "E-Commerce, Gadgets",
  },
  {
    id: 6,
    titleEn: "Screen Recordings",
    titleUr: "اسکرین ریکارڈنگ",
    summary: "Crisp mobile or desktop capture showing exact steps with kinetic captions.",
    bestFor: "AI Tools, SaaS, Websites",
  },
  {
    id: 7,
    titleEn: "Educational Short Videos",
    titleUr: "تعلیمی شارٹ ویڈیوز",
    summary: "Deliver genuine value first (tip/tutorial) and integrate the brand naturally.",
    bestFor: "All Categories",
  },
];

export interface CreatorLevel {
  key: "BEGINNER" | "ACTIVE" | "PROFESSIONAL" | "ELITE" | "VIP";
  nameEn: string;
  nameUr: string;
  badgeColor: string;
  minVerifiedViews: number;
  minCompletedCampaigns: number;
  qualityNote: string;
  unlocks: string[];
}

export const CREATOR_LEVELS: CreatorLevel[] = [
  {
    key: "BEGINNER",
    nameEn: "Beginner Creator",
    nameUr: "نیا تخلیق کار",
    badgeColor: "from-slate-500 to-slate-700",
    minVerifiedViews: 0,
    minCompletedCampaigns: 0,
    qualityNote: "Open to all approved members — no large following required.",
    unlocks: [
      "Access open repost & faceless campaigns",
      "Full Promotion Center downloads & captions",
      "Creator Coaching Center guides",
    ],
  },
  {
    key: "ACTIVE",
    nameEn: "Active Creator",
    nameUr: "فعال تخلیق کار",
    badgeColor: "from-[#2D8CFF] to-[#0A5CD6]",
    minVerifiedViews: 100_000,
    minCompletedCampaigns: 2,
    qualityNote: "Clean policy record with verified links inside 30-day windows.",
    unlocks: [
      "Priority visibility for new Ad Posts",
      "Eligible for milestone bonus campaigns",
      "Faster review queue",
    ],
  },
  {
    key: "PROFESSIONAL",
    nameEn: "Professional Creator",
    nameUr: "پیشہ ور تخلیق کار",
    badgeColor: "from-[#2EC13A] to-[#1FA32A]",
    minVerifiedViews: 500_000,
    minCompletedCampaigns: 5,
    qualityNote: "Consistent organic retention and verified creative compliance.",
    unlocks: [
      "Access to direct Advertiser invitations",
      "Eligible for fixed-fee + view bonus campaigns",
      "Dedicated campaign briefs",
    ],
  },
  {
    key: "ELITE",
    nameEn: "Elite Creator",
    nameUr: "ایلیٹ تخلیق کار",
    badgeColor: "from-[#8B5CF6] to-[#6D28D9]",
    minVerifiedViews: 2_000_000,
    minCompletedCampaigns: 12,
    qualityNote: "Proven multi-platform performance and zero fraud flags.",
    unlocks: [
      "Early access to high-budget brand launches",
      "Higher per-post caps where configured",
      "Custom performance incentives",
    ],
  },
  {
    key: "VIP",
    nameEn: "VIP Creator",
    nameUr: "وی آئی پی تخلیق کار",
    badgeColor: "from-[#FFC83D] to-[#D99100]",
    minVerifiedViews: 5_000_000,
    minCompletedCampaigns: 25,
    qualityNote: "Invitation-only tier verified by ViewEarn Admin.",
    unlocks: [
      "Exclusive brand partnerships & retainers",
      "Priority creator support & feedback",
      "Monthly performance bonus eligibility",
    ],
  },
];

export type EarningModelKey = "PER_MILLION" | "PER_THOUSAND" | "FIXED_VIDEO";

export function calculateMultiModelEstimate(params: {
  model: EarningModelKey;
  videos: number;
  viewsPerVideo: number;
  campaigns: number;
  ratePerMillion: number;
  fixedFeePerVideo: number;
}) {
  const safeVideos = Math.max(1, Math.floor(params.videos || 1));
  const safeViews = Math.max(0, Math.floor(params.viewsPerVideo || 0));
  const safeCampaigns = Math.max(1, Math.floor(params.campaigns || 1));
  const totalVideos = safeVideos * safeCampaigns;
  const totalViews = totalVideos * safeViews;

  let estimatedPkr = 0;
  if (params.model === "PER_MILLION") {
    estimatedPkr = Math.round((totalViews / 1_000_000) * params.ratePerMillion);
  } else if (params.model === "PER_THOUSAND") {
    const ratePerThousand = params.ratePerMillion / 1000;
    estimatedPkr = Math.round((totalViews / 1000) * ratePerThousand);
  } else {
    estimatedPkr = Math.round(totalVideos * Math.max(0, params.fixedFeePerVideo));
  }

  return {
    totalVideos,
    totalViews,
    estimatedPkr,
    ratePerThousand: params.ratePerMillion / 1000,
  };
}
