export interface ToolMetadata {
  id: string;
  name: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  category: "Ads" | "E-commerce" | "Social Media" | "Email";
  badge?: string;
  iconName: string;
  seoTitle: string;
  seoDescription: string;
  creditsPerGen: number;
  popular: boolean;
}

export const TOOLS: ToolMetadata[] = [
  {
    id: "ai-ad-generator",
    name: "AI Ad Generator",
    slug: "ai-ad-generator",
    shortDesc: "Generate high-converting advertising copy for Facebook, Instagram, TikTok, and Google in seconds.",
    fullDesc: "Create compelling ad copy designed to maximize click-through rates and return on ad spend across all major ad networks.",
    category: "Ads",
    badge: "Popular",
    iconName: "Megaphone",
    seoTitle: "AI Ad Generator - Create High Converting Ad Copy | Bestorespeace AI",
    seoDescription: "Free AI Ad Copy Generator for Facebook, TikTok, Instagram & Google Ads. Generate conversion-driven hooks, headlines, and primary copy in seconds.",
    creditsPerGen: 1,
    popular: true,
  },
  {
    id: "product-description-generator",
    name: "Product Description Generator",
    slug: "product-description-generator",
    shortDesc: "Craft persuasive, SEO-friendly product titles, descriptions, and benefit bullet points for e-commerce.",
    fullDesc: "Turn simple product features into irresistible benefits that drive checkout conversions on Shopify, Amazon, and WooCommerce.",
    category: "E-commerce",
    badge: "Must Have",
    iconName: "ShoppingBag",
    seoTitle: "Product Description Generator - AI E-commerce Copywriter | Bestorespeace AI",
    seoDescription: "Generate persuasive e-commerce product titles, short descriptions, bullet points, and SEO meta text instantly with AI.",
    creditsPerGen: 1,
    popular: true,
  },
  {
    id: "facebook-ad-generator",
    name: "Facebook Ad Generator",
    slug: "facebook-ad-generator",
    shortDesc: "Generate targeted Facebook primary copy, scroll-stopping headlines, and CTA options.",
    fullDesc: "Engineered around proven PAS (Problem-Agitate-Solution) and AIDA copy frameworks optimized for Meta Ads Manager.",
    category: "Ads",
    badge: "Facebook",
    iconName: "Facebook",
    seoTitle: "Facebook Ad Generator - High CTR Facebook Copywriter | Bestorespeace AI",
    seoDescription: "Create viral Facebook ad copy and headlines with high click-through rates using our advanced AI copywriting generator.",
    creditsPerGen: 1,
    popular: true,
  },
  {
    id: "instagram-caption-generator",
    name: "Instagram Caption Generator",
    slug: "instagram-caption-generator",
    shortDesc: "Generate engaging Instagram captions, viral hooks, line breaks, and targeted hashtag sets.",
    fullDesc: "Boost engagement, drive profile clicks, and turn followers into customers with optimized Instagram captions.",
    category: "Social Media",
    badge: "Viral",
    iconName: "Instagram",
    seoTitle: "Instagram Caption Generator - Viral Hooks & Hashtags | Bestorespeace AI",
    seoDescription: "Create viral Instagram captions, engaging hooks, and strategic hashtag combinations in seconds.",
    creditsPerGen: 1,
    popular: true,
  },
  {
    id: "google-ad-copy-generator",
    name: "Google Ad Copy Generator",
    slug: "google-ad-copy-generator",
    shortDesc: "Generate high Quality Score Google Search headlines, descriptions, and site link extensions.",
    fullDesc: "Craft tight, high-CTR search ad text that matches user intent and passes Google Ads character limits.",
    category: "Ads",
    badge: "Google",
    iconName: "Search",
    seoTitle: "Google Ad Copy Generator - High Quality Score Copy | Bestorespeace AI",
    seoDescription: "Generate high-CTR Google Search headlines, description lines, and callouts that convert.",
    creditsPerGen: 1,
    popular: false,
  },
  {
    id: "tiktok-script-generator",
    name: "TikTok Script & Hook Generator",
    slug: "tiktok-script-generator",
    shortDesc: "Generate viral 3-second visual hooks, audio scripts, and video captions for TikTok and Reels.",
    fullDesc: "Designed for e-commerce sellers and DTC brands looking to win with short-form organic and paid video ads.",
    category: "Social Media",
    badge: "Trending",
    iconName: "Video",
    seoTitle: "TikTok Script Generator - 3-Second Viral Hooks | Bestorespeace AI",
    seoDescription: "Generate winning TikTok video scripts, visual hooks, and captions that hold viewer attention.",
    creditsPerGen: 1,
    popular: false,
  },
  {
    id: "amazon-listing-generator",
    name: "Amazon Listing Generator",
    slug: "amazon-listing-generator",
    shortDesc: "Generate keyword-rich Amazon product titles, 5 benefit bullet points, and product details.",
    fullDesc: "Rank higher on Amazon search and convert browsers into buyers with structured, keyword-optimized copy.",
    category: "E-commerce",
    badge: "Amazon",
    iconName: "Box",
    seoTitle: "Amazon Product Listing Generator - SEO Bullets & Title | Bestorespeace AI",
    seoDescription: "Optimize your Amazon storefront with keyword-rich product titles, strategic bullet points, and descriptions.",
    creditsPerGen: 1,
    popular: false,
  },
  {
    id: "email-marketing-generator",
    name: "Email Marketing Copywriter",
    slug: "email-marketing-generator",
    shortDesc: "Generate high open-rate subject lines, preview text, and promotional email body copy.",
    fullDesc: "Boost email ROI with persuasive product launches, abandon cart recovery emails, and flash sale sequences.",
    category: "Email",
    badge: "High Open Rate",
    iconName: "Mail",
    seoTitle: "AI Email Copywriter - High Open Rate Email Campaigns | Bestorespeace AI",
    seoDescription: "Create high-converting email campaign subject lines, body copy, and CTAs that get read and clicked.",
    creditsPerGen: 1,
    popular: false,
  },
];
