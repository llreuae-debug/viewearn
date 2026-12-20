import { PrismaClient, UserRole, UserStatus, PromoterType, PaymentMethod, CampaignStatus, AssetType, SocialPlatform, SubmissionStatus, VerificationMethod, VerificationStatus, TransactionType, TransactionStatus, WithdrawalStatus, ReferralStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding ViewEarn PostgreSQL database...");

  // 1. Platform Settings
  await prisma.platformSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      platformName: "ViewEarn",
      tagline: "Promote. Get Views. Earn Money.",
      defaultCampaignChargePerMillion: 7500,
      defaultPromoterRewardPerMillion: 5000,
      defaultPlatformMarginPerMillion: 2500,
      minWithdrawalPkr: 500,
      referralBonusPkr: 250,
      referralBonusPercent: 5,
      registrationFeePkr: 0,
      announcementBanner:
        "Demo Mode Active: Sample campaigns, metrics, and transactions are clearly labeled as Demo Data. Standard payout: Rs. 5,000 per 1 Million verified views.",
      supportEmail: "support@viewearn.pk",
      supportWhatsapp: "+92 300 8439327",
      rewardTiers: [
        { views: 100000, label: "100,000", campaignCharge: 750, promoterReward: 500, platformMargin: 250 },
        { views: 250000, label: "250,000", campaignCharge: 1875, promoterReward: 1250, platformMargin: 625 },
        { views: 500000, label: "500,000", campaignCharge: 3750, promoterReward: 2500, platformMargin: 1250 },
        { views: 1000000, label: "1 Million", campaignCharge: 7500, promoterReward: 5000, platformMargin: 2500 },
        { views: 2000000, label: "2 Million", campaignCharge: 15000, promoterReward: 10000, platformMargin: 5000 },
        { views: 5000000, label: "5 Million", campaignCharge: 37500, promoterReward: 25000, platformMargin: 12500 },
        { views: 10000000, label: "10 Million", campaignCharge: 75000, promoterReward: 50000, platformMargin: 25000 },
      ],
    },
  });

  const adminHash = await bcrypt.hash("Admin@1234", 10);
  const promoterHash = await bcrypt.hash("Promoter@1234", 10);

  // 2. Admin User
  const admin = await prisma.user.upsert({
    where: { email: "admin@viewearn.pk" },
    update: {},
    create: {
      promoterId: "VE-ADMIN-01",
      referralCode: "VIEWEARNADMIN",
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
      fullName: "Bilal Ahmed (Admin)",
      email: "admin@viewearn.pk",
      passwordHash: adminHash,
      mobileNumber: "+92 300 1112233",
      whatsappNumber: "+92 300 1112233",
      city: "Lahore",
      country: "Pakistan",
      promoterType: PromoterType.DIGITAL_MARKETING_PARTNER,
      preferredPaymentMethod: PaymentMethod.BANK_TRANSFER,
      emailVerified: true,
      socialVerified: true,
      socialLinks: {
        tiktok: "https://tiktok.com/@viewearnpk",
        instagram: "https://instagram.com/viewearnpk",
      },
      wallet: {
        create: {},
      },
    },
  });

  // 3. Demo Promoters
  const ali = await prisma.user.upsert({
    where: { email: "ali.khan@demo.viewearn.pk" },
    update: {},
    create: {
      promoterId: "VE-1001",
      referralCode: "PROMOTER123",
      role: UserRole.PROMOTER,
      status: UserStatus.ACTIVE,
      fullName: "Ali Raza Khan [Demo]",
      email: "ali.khan@demo.viewearn.pk",
      passwordHash: promoterHash,
      mobileNumber: "+92 301 5550101",
      whatsappNumber: "+92 301 5550101",
      city: "Lahore",
      country: "Pakistan",
      promoterType: PromoterType.SOCIAL_MEDIA_PROMOTER,
      preferredPaymentMethod: PaymentMethod.JAZZCASH,
      paymentAccountTitle: "Ali Raza Khan",
      paymentAccountNumber: "03015550101",
      emailVerified: true,
      socialVerified: true,
      socialLinks: {
        tiktok: "https://tiktok.com/@alirazakhan_pk",
        instagram: "https://instagram.com/aliraza.reels",
        youtube: "https://youtube.com/@alirazashorts",
      },
      wallet: {
        create: {
          totalEarningsPkr: 13250,
          pendingEarningsPkr: 1600,
          approvedEarningsPkr: 13250,
          withdrawableBalancePkr: 8250,
          totalWithdrawalsPkr: 5000,
        },
      },
    },
    include: { wallet: true },
  });

  const sana = await prisma.user.upsert({
    where: { email: "sana.tariq@demo.viewearn.pk" },
    update: {},
    create: {
      promoterId: "VE-1002",
      referralCode: "SANA2026",
      role: UserRole.PROMOTER,
      status: UserStatus.ACTIVE,
      fullName: "Sana Tariq [Demo]",
      email: "sana.tariq@demo.viewearn.pk",
      passwordHash: promoterHash,
      mobileNumber: "+92 345 5550202",
      whatsappNumber: "+92 345 5550202",
      city: "Karachi",
      country: "Pakistan",
      promoterType: PromoterType.AFFILIATE_MARKETER,
      preferredPaymentMethod: PaymentMethod.EASYPAISA,
      paymentAccountTitle: "Sana Tariq",
      paymentAccountNumber: "03455550202",
      referredById: ali.id,
      emailVerified: true,
      socialVerified: true,
      socialLinks: {
        instagram: "https://instagram.com/sanatariq.official",
        tiktok: "https://tiktok.com/@sanatariqpk",
      },
      wallet: {
        create: {
          totalEarningsPkr: 6250,
          pendingEarningsPkr: 0,
          approvedEarningsPkr: 6250,
          withdrawableBalancePkr: 4250,
          totalWithdrawalsPkr: 2000,
        },
      },
    },
    include: { wallet: true },
  });

  const hamza = await prisma.user.upsert({
    where: { email: "hamza.malik@demo.viewearn.pk" },
    update: {},
    create: {
      promoterId: "VE-1003",
      referralCode: "HAMZA99",
      role: UserRole.PROMOTER,
      status: UserStatus.ACTIVE,
      fullName: "Hamza Malik [Demo]",
      email: "hamza.malik@demo.viewearn.pk",
      passwordHash: promoterHash,
      mobileNumber: "+92 333 5550303",
      whatsappNumber: "+92 333 5550303",
      city: "Islamabad",
      country: "Pakistan",
      promoterType: PromoterType.CONTENT_DISTRIBUTION_PARTNER,
      preferredPaymentMethod: PaymentMethod.BANK_TRANSFER,
      paymentAccountTitle: "Hamza Malik",
      paymentAccountNumber: "PK36MEZN0002810104556789",
      bankName: "Meezan Bank",
      referredById: ali.id,
      emailVerified: true,
      socialVerified: false,
      socialLinks: {
        facebook: "https://facebook.com/hamzamalikdigital",
        youtube: "https://youtube.com/@hamzatechpk",
      },
      wallet: {
        create: {
          totalEarningsPkr: 2500,
          pendingEarningsPkr: 1250,
          approvedEarningsPkr: 2500,
          withdrawableBalancePkr: 2500,
          totalWithdrawalsPkr: 0,
        },
      },
    },
    include: { wallet: true },
  });

  // 4. Demo Campaigns
  const now = new Date();
  const in30Days = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const in45Days = new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000);
  const ago10Days = new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000);

  const c1 = await prisma.campaign.upsert({
    where: { slug: "demo-payfast-digital-wallet" },
    update: {},
    create: {
      slug: "demo-payfast-digital-wallet",
      title: "[DEMO] PayFast Pakistan — Zero-Fee Digital Wallet Launch",
      brandName: "PayFast Pakistan (Demo Brand)",
      category: "Fintech & Payments",
      description:
        "Promote PayFast Pakistan's zero-fee instant bank & wallet transfers. Download the 9:16 vertical reel or square ad and publish on TikTok, Instagram Reels, or YouTube Shorts.",
      instructions:
        "1. Keep the video unedited with full audio.\n2. Include all required hashtags in the caption.\n3. Pin the official signup call-to-action in the first comment.\n4. Submit your live public post link within 24 hours of publishing.",
      requiredHashtags: ["#PayFastPK", "#ZeroFeeTransfers", "#DigitalPakistan", "#ViewEarnPartner"],
      allowedPlatforms: [SocialPlatform.TIKTOK, SocialPlatform.INSTAGRAM_REELS, SocialPlatform.YOUTUBE_SHORTS, SocialPlatform.FACEBOOK],
      thumbnailUrl: "/assets/demo/payfast-thumb.svg",
      videoUrl: "/assets/demo/payfast-reel-9x16.mp4",
      videoDuration: "0:30",
      budgetPkr: 150000,
      spentPkr: 22500,
      targetViews: 20000000,
      verifiedViewsTotal: 3000000,
      campaignChargePerMillion: 7500,
      promoterRewardPerMillion: 5000,
      platformMarginPerMillion: 2500,
      maxPayableViewsPerPost: 3000000,
      approvalRequirements: "Public account, organic engagement, minimum 5,000 views before payout review.",
      startDate: ago10Days,
      endDate: in30Days,
      status: CampaignStatus.ACTIVE,
      isDemo: true,
    },
  });

  const c2 = await prisma.campaign.upsert({
    where: { slug: "demo-khaadi-winter-pret" },
    update: {},
    create: {
      slug: "demo-khaadi-winter-pret",
      title: "[DEMO] Khaadi Winter Pret — 48-Hour Flash Collection",
      brandName: "Khaadi Apparel (Demo Brand)",
      category: "Fashion & Retail",
      description:
        "Showcase the new Winter Pret collection across Instagram Reels, TikTok, and Facebook Pages. High-conversion fashion creative with ready-made captions.",
      instructions:
        "1. Use the provided square 1:1 or vertical 9:16 edit.\n2. Do not crop brand logos or watermark.\n3. Tag the campaign hashtags clearly in the first two lines.",
      requiredHashtags: ["#KhaadiWinter", "#WinterPretPK", "#PakistaniFashion"],
      allowedPlatforms: [SocialPlatform.INSTAGRAM_REELS, SocialPlatform.TIKTOK, SocialPlatform.FACEBOOK],
      thumbnailUrl: "/assets/demo/khaadi-thumb.svg",
      videoUrl: "/assets/demo/khaadi-square-1x1.mp4",
      videoDuration: "0:25",
      budgetPkr: 90000,
      spentPkr: 9375,
      targetViews: 12000000,
      verifiedViewsTotal: 1250000,
      campaignChargePerMillion: 7500,
      promoterRewardPerMillion: 5000,
      platformMarginPerMillion: 2500,
      maxPayableViewsPerPost: 2000000,
      approvalRequirements: "Must remain live for at least 14 days; no bot traffic or paid view boosting.",
      startDate: ago10Days,
      endDate: in30Days,
      status: CampaignStatus.ACTIVE,
      isDemo: true,
    },
  });

  const c3 = await prisma.campaign.upsert({
    where: { slug: "demo-foodpanda-pro-delivery" },
    update: {},
    create: {
      slug: "demo-foodpanda-pro-delivery",
      title: "[DEMO] Foodpanda Pro — Free Delivery Across Pakistan",
      brandName: "Foodpanda Pakistan (Demo Brand)",
      category: "Food & Delivery",
      description:
        "Boosted promoter rate campaign! Earn Rs. 5,500 per 1 Million verified views promoting Foodpanda Pro unlimited free delivery across Lahore, Karachi, and Islamabad.",
      instructions:
        "1. Publish during lunch (12–3 PM) or dinner (7–10 PM PKT) for best organic reach.\n2. Include the promo caption and hashtags verbatim.",
      requiredHashtags: ["#FoodpandaProPK", "#FreeDelivery", "#FoodiesOfPakistan"],
      allowedPlatforms: [SocialPlatform.TIKTOK, SocialPlatform.INSTAGRAM_REELS, SocialPlatform.YOUTUBE_SHORTS],
      thumbnailUrl: "/assets/demo/foodpanda-thumb.svg",
      videoUrl: "/assets/demo/foodpanda-reel-9x16.mp4",
      videoDuration: "0:20",
      budgetPkr: 120000,
      spentPkr: 8000,
      targetViews: 15000000,
      verifiedViewsTotal: 1000000,
      campaignChargePerMillion: 8000,
      promoterRewardPerMillion: 5500,
      platformMarginPerMillion: 2500,
      maxPayableViewsPerPost: 2500000,
      approvalRequirements: "Verified organic Pakistani audience; screenshot of analytics insights required for >500k views.",
      startDate: ago10Days,
      endDate: in45Days,
      status: CampaignStatus.ACTIVE,
      isDemo: true,
    },
  });

  const c4 = await prisma.campaign.upsert({
    where: { slug: "demo-daraz-tech-clearance" },
    update: {},
    create: {
      slug: "demo-daraz-tech-clearance",
      title: "[DEMO] Daraz Tech Clearance — Mega Electronics Sale",
      brandName: "Daraz Pakistan (Demo Brand)",
      category: "E-Commerce & Tech",
      description:
        "Share the official 16:9 YouTube & Facebook tech sale promo video covering smartphones, earbuds, and laptops with up to 50% off.",
      instructions:
        "1. Ideal for YouTube channels, Facebook Watch, and tech review pages.\n2. Keep the brand end-card visible for the full duration.",
      requiredHashtags: ["#DarazTechSale", "#DarazPK", "#TechDealsPakistan"],
      allowedPlatforms: [SocialPlatform.YOUTUBE, SocialPlatform.FACEBOOK, SocialPlatform.YOUTUBE_SHORTS],
      thumbnailUrl: "/assets/demo/daraz-thumb.svg",
      videoUrl: "/assets/demo/daraz-landscape-16x9.mp4",
      videoDuration: "0:45",
      budgetPkr: 75000,
      spentPkr: 3750,
      targetViews: 10000000,
      verifiedViewsTotal: 500000,
      campaignChargePerMillion: 7500,
      promoterRewardPerMillion: 5000,
      platformMarginPerMillion: 2500,
      maxPayableViewsPerPost: 2000000,
      approvalRequirements: "Public video with visible view counter and genuine engagement ratio.",
      startDate: ago10Days,
      endDate: in45Days,
      status: CampaignStatus.ACTIVE,
      isDemo: true,
    },
  });

  // 5. Promotional Assets (only insert if none exist)
  const existingAssets = await prisma.promotionalAsset.count();
  if (existingAssets === 0) {
    await prisma.promotionalAsset.createMany({
      data: [
        {
          campaignId: c1.id,
          title: "PayFast 9:16 Vertical Reel (HD MP4)",
          assetType: AssetType.REEL_9_16,
          fileUrl: "/assets/demo/payfast-reel-9x16.mp4",
          fileSize: "54 KB (Demo)",
          dimensions: "720x1280",
          duration: "0:30",
          captionText: "Send money anywhere in Pakistan with Rs. 0 fee! Try PayFast today.",
          hashtags: "#PayFastPK #ZeroFeeTransfers #DigitalPakistan #ViewEarnPartner",
          downloadCount: 142,
        },
        {
          campaignId: c1.id,
          title: "PayFast Promo Banner (SVG/HD)",
          assetType: AssetType.BANNER,
          fileUrl: "/assets/demo/payfast-thumb.svg",
          fileSize: "1.2 KB",
          dimensions: "800x450",
          captionText: "Zero-fee instant transfers with PayFast Pakistan.",
          hashtags: "#PayFastPK #DigitalPakistan",
          downloadCount: 89,
        },
        {
          campaignId: c2.id,
          title: "Khaadi Winter Pret 1:1 Square Video",
          assetType: AssetType.SQUARE_1_1,
          fileUrl: "/assets/demo/khaadi-square-1x1.mp4",
          fileSize: "52 KB (Demo)",
          dimensions: "720x720",
          duration: "0:25",
          captionText: "48-Hour Winter Pret Flash Collection is live! Shop before sizes sell out.",
          hashtags: "#KhaadiWinter #WinterPretPK #PakistaniFashion",
          downloadCount: 96,
        },
        {
          campaignId: c3.id,
          title: "Foodpanda Pro 9:16 Vertical Reel",
          assetType: AssetType.REEL_9_16,
          fileUrl: "/assets/demo/foodpanda-reel-9x16.mp4",
          fileSize: "54 KB (Demo)",
          dimensions: "720x1280",
          duration: "0:20",
          captionText: "Unlimited free delivery on your favorite restaurants with Foodpanda Pro!",
          hashtags: "#FoodpandaProPK #FreeDelivery #FoodiesOfPakistan",
          downloadCount: 118,
        },
        {
          campaignId: c4.id,
          title: "Daraz Tech Clearance 16:9 Video (MP4)",
          assetType: AssetType.VIDEO_MP4,
          fileUrl: "/assets/demo/daraz-landscape-16x9.mp4",
          fileSize: "54 KB (Demo)",
          dimensions: "1280x720",
          duration: "0:45",
          captionText: "Up to 50% off smartphones, laptops & accessories on Daraz Tech Clearance!",
          hashtags: "#DarazTechSale #DarazPK #TechDealsPakistan",
          downloadCount: 64,
        },
      ],
    });
  }

  // 6. Demo Submissions & View Verifications
  const existingSubs = await prisma.submission.count();
  if (existingSubs === 0 && ali.wallet && sana.wallet && hamza.wallet) {
    const sub1 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1001",
        userId: ali.id,
        campaignId: c1.id,
        platform: SocialPlatform.TIKTOK,
        postUrl: "https://www.tiktok.com/@alirazakhan_pk/video/7450011223344",
        normalizedUrl: "tiktok.com/@alirazakhan_pk/video/7450011223344",
        socialUsername: "@alirazakhan_pk",
        screenshotUrl: "/assets/demo/payfast-thumb.svg",
        initialViews: 45000,
        verifiedViews: 1500000,
        paidViews: 1500000,
        publishedAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000),
        notes: "Posted during evening peak hours with pinned CTA comment.",
        adminNotes: "Verified organic TikTok analytics screenshot. Eligible views approved.",
        status: SubmissionStatus.APPROVED,
        fraudScore: 6,
        fraudFlags: [],
        rewardEarnedPkr: 7500,
        campaignChargePkr: 11250,
        platformMarginPkr: 3750,
        isDemo: true,
      },
    });

    const sub2 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1002",
        userId: ali.id,
        campaignId: c3.id,
        platform: SocialPlatform.INSTAGRAM_REELS,
        postUrl: "https://www.instagram.com/reel/CxDemoFoodpanda01/",
        normalizedUrl: "instagram.com/reel/cxdemofoodpanda01",
        socialUsername: "@aliraza.reels",
        screenshotUrl: "/assets/demo/foodpanda-thumb.svg",
        initialViews: 22000,
        verifiedViews: 1000000,
        paidViews: 1000000,
        publishedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        notes: "Strong engagement from Lahore & Karachi foodies.",
        adminNotes: "Approved at boosted Rs. 5,500 / 1M rate.",
        status: SubmissionStatus.APPROVED,
        fraudScore: 9,
        fraudFlags: [],
        rewardEarnedPkr: 5500,
        campaignChargePkr: 8000,
        platformMarginPkr: 2500,
        isDemo: true,
      },
    });

    const sub3 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1003",
        userId: ali.id,
        campaignId: c2.id,
        platform: SocialPlatform.YOUTUBE_SHORTS,
        postUrl: "https://www.youtube.com/shorts/DemoKhaadi003",
        normalizedUrl: "youtube.com/shorts/demokhaadi003",
        socialUsername: "@alirazashorts",
        screenshotUrl: "/assets/demo/khaadi-thumb.svg",
        initialViews: 320000,
        verifiedViews: 0,
        paidViews: 0,
        publishedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        notes: "Growing fast, requesting first verification pass.",
        status: SubmissionStatus.UNDER_REVIEW,
        fraudScore: 14,
        fraudFlags: [],
        isDemo: true,
      },
    });

    const sub4 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1004",
        userId: sana.id,
        campaignId: c2.id,
        platform: SocialPlatform.INSTAGRAM_REELS,
        postUrl: "https://www.instagram.com/reel/CxDemoKhaadiSana/",
        normalizedUrl: "instagram.com/reel/cxdemokhaadisana",
        socialUsername: "@sanatariq.official",
        screenshotUrl: "/assets/demo/khaadi-thumb.svg",
        initialViews: 185000,
        verifiedViews: 1250000,
        paidViews: 1250000,
        publishedAt: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000),
        adminNotes: "Clean organic reach verified.",
        status: SubmissionStatus.APPROVED,
        fraudScore: 5,
        fraudFlags: [],
        rewardEarnedPkr: 6250,
        campaignChargePkr: 9375,
        platformMarginPkr: 3125,
        isDemo: true,
      },
    });

    const sub5 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1005",
        userId: hamza.id,
        campaignId: c4.id,
        platform: SocialPlatform.YOUTUBE,
        postUrl: "https://www.youtube.com/watch?v=DemoDarazHamza05",
        normalizedUrl: "youtube.com/watch?v=demodarazhamza05",
        socialUsername: "@hamzatechpk",
        screenshotUrl: "/assets/demo/daraz-thumb.svg",
        initialViews: 84000,
        verifiedViews: 500000,
        paidViews: 500000,
        publishedAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
        adminNotes: "Verified via YouTube public stats & creator studio screenshot.",
        status: SubmissionStatus.APPROVED,
        fraudScore: 11,
        fraudFlags: [],
        rewardEarnedPkr: 2500,
        campaignChargePkr: 3750,
        platformMarginPkr: 1250,
        isDemo: true,
      },
    });

    const sub6 = await prisma.submission.create({
      data: {
        submissionCode: "SUB-DEMO-1006",
        userId: hamza.id,
        campaignId: c1.id,
        platform: SocialPlatform.FACEBOOK,
        postUrl: "https://www.facebook.com/hamzamalikdigital/videos/99887766",
        normalizedUrl: "facebook.com/hamzamalikdigital/videos/99887766",
        socialUsername: "hamzamalikdigital",
        screenshotUrl: "/assets/demo/payfast-thumb.svg",
        initialViews: 250000,
        verifiedViews: 0,
        paidViews: 0,
        publishedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        status: SubmissionStatus.FLAGGED,
        fraudScore: 72,
        fraudFlags: ["Sudden view spike vs low comment/like ratio", "Manual creator analytics screenshot requested"],
        adminNotes: "Flagged by anti-fraud rules — awaiting Meta Business Suite insights proof.",
        isDemo: true,
      },
    });

    // View Verification Logs
    await prisma.viewVerification.createMany({
      data: [
        {
          submissionId: sub1.id,
          verifiedById: admin.id,
          method: VerificationMethod.MANUAL_ADMIN,
          previousViews: 0,
          reportedViews: 1540000,
          eligibleViews: 1500000,
          deltaViews: 1500000,
          rewardCreditedPkr: 7500,
          fraudIndicators: [],
          notes: "Filtered 40k non-eligible repeat impressions; credited 1.5M verified views.",
          status: VerificationStatus.VERIFIED,
        },
        {
          submissionId: sub2.id,
          verifiedById: admin.id,
          method: VerificationMethod.MANUAL_ADMIN,
          previousViews: 0,
          reportedViews: 1020000,
          eligibleViews: 1000000,
          deltaViews: 1000000,
          rewardCreditedPkr: 5500,
          fraudIndicators: [],
          notes: "Instagram Insights verified; credited 1.0M views at Rs. 5,500/1M.",
          status: VerificationStatus.VERIFIED,
        },
        {
          submissionId: sub4.id,
          verifiedById: admin.id,
          method: VerificationMethod.MANUAL_ADMIN,
          previousViews: 0,
          reportedViews: 1250000,
          eligibleViews: 1250000,
          deltaViews: 1250000,
          rewardCreditedPkr: 6250,
          fraudIndicators: [],
          notes: "Verified Khaadi Reel performance.",
          status: VerificationStatus.VERIFIED,
        },
        {
          submissionId: sub5.id,
          verifiedById: admin.id,
          method: VerificationMethod.API_SYNC,
          previousViews: 0,
          reportedViews: 500000,
          eligibleViews: 500000,
          deltaViews: 500000,
          rewardCreditedPkr: 2500,
          fraudIndicators: [],
          notes: "Verified YouTube view telemetry.",
          status: VerificationStatus.VERIFIED,
        },
        {
          submissionId: sub6.id,
          verifiedById: admin.id,
          method: VerificationMethod.AUTOMATED_FRAUD_CHECK,
          previousViews: 0,
          reportedViews: 250000,
          eligibleViews: 0,
          deltaViews: 0,
          rewardCreditedPkr: 0,
          fraudIndicators: ["Abnormal view velocity", "Missing Meta Insights screenshot"],
          notes: "Hold placed until manual verification completes.",
          status: VerificationStatus.FLAGGED,
        },
      ],
    });

    // Referrals
    await prisma.referral.createMany({
      data: [
        {
          referrerId: ali.id,
          referredUserId: sana.id,
          status: ReferralStatus.PAID,
          bonusAmountPkr: 250,
          paidAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        },
        {
          referrerId: ali.id,
          referredUserId: hamza.id,
          status: ReferralStatus.APPROVED,
          bonusAmountPkr: 250,
        },
      ],
    });

    // Withdrawals
    const wd1 = await prisma.withdrawal.create({
      data: {
        transactionRef: "WD-DEMO-9001",
        userId: ali.id,
        walletId: ali.wallet.id,
        amountPkr: 5000,
        method: PaymentMethod.JAZZCASH,
        accountHolderName: "Ali Raza Khan",
        accountNumber: "03015550101",
        status: WithdrawalStatus.PAID,
        adminNote: "Disbursed via JazzCash TID #JC8829104 [Demo]",
        processedById: admin.id,
        processedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
    });

    await prisma.withdrawal.create({
      data: {
        transactionRef: "WD-DEMO-9002",
        userId: sana.id,
        walletId: sana.wallet.id,
        amountPkr: 2000,
        method: PaymentMethod.EASYPAISA,
        accountHolderName: "Sana Tariq",
        accountNumber: "03455550202",
        status: WithdrawalStatus.PROCESSING,
        adminNote: "Queued for Easypaisa settlement batch [Demo]",
        processedById: admin.id,
      },
    });

    // Transactions
    await prisma.transaction.createMany({
      data: [
        {
          referenceId: "TXN-DEMO-001",
          userId: ali.id,
          walletId: ali.wallet.id,
          type: TransactionType.CAMPAIGN_REWARD,
          amountPkr: 7500,
          balanceAfterPkr: 7500,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] Verified 1,500,000 views on PayFast Pakistan Campaign",
          submissionId: sub1.id,
          createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-002",
          userId: ali.id,
          walletId: ali.wallet.id,
          type: TransactionType.REFERRAL_BONUS,
          amountPkr: 250,
          balanceAfterPkr: 7750,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] Affiliate Referral Bonus — Sana Tariq approved",
          createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-003",
          userId: ali.id,
          walletId: ali.wallet.id,
          type: TransactionType.CAMPAIGN_REWARD,
          amountPkr: 5500,
          balanceAfterPkr: 13250,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] Verified 1,000,000 views on Foodpanda Pro Campaign",
          submissionId: sub2.id,
          createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-004",
          userId: ali.id,
          walletId: ali.wallet.id,
          type: TransactionType.WITHDRAWAL_DEBIT,
          amountPkr: -5000,
          balanceAfterPkr: 8250,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] JazzCash Withdrawal Paid (WD-DEMO-9001)",
          withdrawalId: wd1.id,
          createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-005",
          userId: sana.id,
          walletId: sana.wallet.id,
          type: TransactionType.CAMPAIGN_REWARD,
          amountPkr: 6250,
          balanceAfterPkr: 6250,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] Verified 1,250,000 views on Khaadi Winter Pret Campaign",
          submissionId: sub4.id,
          createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-006",
          userId: sana.id,
          walletId: sana.wallet.id,
          type: TransactionType.WITHDRAWAL_DEBIT,
          amountPkr: -2000,
          balanceAfterPkr: 4250,
          status: TransactionStatus.PENDING,
          description: "[Demo] Easypaisa Withdrawal Requested (WD-DEMO-9002)",
          createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        },
        {
          referenceId: "TXN-DEMO-007",
          userId: hamza.id,
          walletId: hamza.wallet.id,
          type: TransactionType.CAMPAIGN_REWARD,
          amountPkr: 2500,
          balanceAfterPkr: 2500,
          status: TransactionStatus.COMPLETED,
          description: "[Demo] Verified 500,000 views on Daraz Tech Clearance Campaign",
          submissionId: sub5.id,
          createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
        },
      ],
    });

    // Audit Logs
    await prisma.auditLog.createMany({
      data: [
        {
          actorId: admin.id,
          actorEmail: admin.email,
          actorRole: "ADMIN",
          action: "SEED_DEMO_ENVIRONMENT",
          entityType: "System",
          details: { note: "Initialized demo campaigns, promoters, submissions, and wallets." },
        },
        {
          actorId: admin.id,
          actorEmail: admin.email,
          actorRole: "ADMIN",
          action: "VERIFY_SUBMISSION_VIEWS",
          entityType: "Submission",
          entityId: sub1.id,
          details: { eligibleViews: 1500000, rewardCreditedPkr: 7500 },
        },
        {
          actorId: admin.id,
          actorEmail: admin.email,
          actorRole: "ADMIN",
          action: "APPROVE_WITHDRAWAL",
          entityType: "Withdrawal",
          entityId: wd1.id,
          details: { amountPkr: 5000, method: "JAZZCASH" },
        },
      ],
    });
  }

  console.log("ViewEarn seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
