import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface AdGeneratorInput {
  productName: string;
  productDescription: string;
  productFeatures: string;
  targetAudience: string;
  platform: "Facebook" | "Instagram" | "TikTok" | "Google Ads" | string;
  tone: "Professional" | "Persuasive" | "Viral" | "Luxury" | "Friendly" | string;
}

export interface ProductDescriptionInput {
  productName: string;
  productFeatures: string;
  productBenefits: string;
  targetAudience: string;
  tone: "Professional" | "Persuasive" | "Viral" | "Luxury" | "Friendly" | string;
}

export interface AdGeneratorOutput {
  primaryText: string;
  headline: string;
  description: string;
  cta: string;
  variations: { headline: string; primaryText: string; cta: string }[];
  marketingAngle: string;
  hashtags: string[];
}

export interface ProductDescriptionOutput {
  productTitle: string;
  shortDescription: string;
  longDescription: string;
  keyBenefits: string[];
  bulletPoints: string[];
  cta: string;
  seoMetaDescription: string;
}

export async function generateAdCopy(input: AdGeneratorInput): Promise<AdGeneratorOutput> {
  const prompt = `
You are an elite e-commerce conversion copywriting specialist.
Generate a high-converting ${input.platform} advertisement copy based on the following details:

Product Name: ${input.productName}
Product Description: ${input.productDescription}
Features: ${input.productFeatures}
Target Audience: ${input.targetAudience}
Platform: ${input.platform}
Tone: ${input.tone}

Respond strictly in valid JSON format matching this exact JSON schema (do not wrap in markdown codeblocks if possible, or use standard json format):
{
  "primaryText": "The main ad caption written specifically for ${input.platform} in a ${input.tone} tone. Use high-converting copywriting frameworks like PAS or AIDA. Include strategic emojis.",
  "headline": "A punchy, high-CTR headline under 10 words.",
  "description": "Supporting secondary line or offer highlight.",
  "cta": "Actionable Call To Action button copy (e.g. Shop Now, Get 20% Off, Claim Yours Today)",
  "variations": [
    {
      "headline": "Alternative Hook 1",
      "primaryText": "Alternative body angle highlighting another benefit.",
      "cta": "CTA text"
    },
    {
      "headline": "Alternative Hook 2",
      "primaryText": "Alternative body angle targeting pain points.",
      "cta": "CTA text"
    }
  ],
  "marketingAngle": "A brief explanation of why this copy works for ${input.targetAudience}",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"]
}
`;

  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleaned = cleanJsonResponse(text);
      return JSON.parse(cleaned) as AdGeneratorOutput;
    } catch (err) {
      console.warn("Gemini API call failed or missing key, falling back to internal generator engine:", err);
    }
  }

  // High-converting algorithmic fallback engine
  return generateAdCopyFallback(input);
}

export async function generateProductDescription(input: ProductDescriptionInput): Promise<ProductDescriptionOutput> {
  const prompt = `
You are an expert e-commerce product description writer.
Create a high-converting, SEO-optimized product listing based on:

Product Name: ${input.productName}
Features: ${input.productFeatures}
Benefits: ${input.productBenefits}
Target Audience: ${input.targetAudience}
Tone: ${input.tone}

Respond strictly in valid JSON matching this schema:
{
  "productTitle": "SEO optimized headline title for the product listing",
  "shortDescription": "2-3 punchy sentences highlighting the key value proposition for quick skim readers",
  "longDescription": "Detailed persuasive overview (3 paragraphs) telling a narrative, solving pain points, and presenting the lifestyle value of the product",
  "keyBenefits": [
    "Benefit 1 narrative explanation",
    "Benefit 2 narrative explanation",
    "Benefit 3 narrative explanation"
  ],
  "bulletPoints": [
    "Feature Bullet 1 - Benefit detail",
    "Feature Bullet 2 - Benefit detail",
    "Feature Bullet 3 - Benefit detail",
    "Feature Bullet 4 - Benefit detail"
  ],
  "cta": "Compelling checkout / add to cart call to action text",
  "seoMetaDescription": "Under 155 character Meta Description optimized for Google Search click-through rate"
}
`;

  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleaned = cleanJsonResponse(text);
      return JSON.parse(cleaned) as ProductDescriptionOutput;
    } catch (err) {
      console.warn("Gemini API call failed or missing key, falling back to internal generator engine:", err);
    }
  }

  // Fallback engine
  return generateProductDescriptionFallback(input);
}

function cleanJsonResponse(raw: string): string {
  let cleaned = raw.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.replace(/^```json\s*/, "").replace(/\s*```$/, "");
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```\s*/, "").replace(/\s*```$/, "");
  }
  return cleaned;
}

// Internal Algorithmic Copywriters for Guaranteed Reliability
function generateAdCopyFallback(input: AdGeneratorInput): AdGeneratorOutput {
  const pName = input.productName || "Your Premium Product";
  const platform = input.platform || "Facebook";
  const tone = input.tone || "Persuasive";
  const target = input.targetAudience || "smart shoppers";
  const features = input.productFeatures || "premium quality and fast results";

  const emojis = tone === "Viral" ? "🔥⚡🚀" : tone === "Luxury" ? "✨👑💎" : tone === "Friendly" ? "😊💙⭐" : "🎯📈💪";

  let primaryText = "";
  let headline = "";
  let cta = "Shop Now & Save 20%";

  if (platform === "TikTok") {
    primaryText = `Stop scrolling! 🛑 If you're a ${target}, you NEED to know about ${pName}.\n\nHere's why everyone is talking about it:\n✅ ${features}\n✅ Engineered for effortless performance\n✅ Guaranteed satisfaction or your money back!\n\n${emojis} Don't wait until stock runs out. Tap the link below to get yours with free express shipping today!`;
    headline = `🔥 Ready to upgrade your routine? Try ${pName}!`;
    cta = "Get Yours Today";
  } else if (platform === "Instagram") {
    primaryText = `Transform the way you experience ${pName}. ✨\n\nDesigned specifically for ${target}, ${pName} combines premium functionality with effortless convenience.\n\nKey Highlights:\n🔹 ${features}\n🔹 Proven reliability backed by hundreds of 5-star reviews\n🔹 Sleek, modern design that delivers results\n\n👇 Click the link in our bio or tap below to claim your exclusive order bonus today! ${emojis}`;
    headline = `Experience the ${pName} Difference Today`;
    cta = "Shop Collection";
  } else if (platform === "Google Ads") {
    primaryText = `Discover ${pName} - Built for ${target}. ${features}. Order today and enjoy limited-time discount with free shipping & 30-day risk-free guarantee!`;
    headline = `Official ${pName} - Fast Shipping & 20% Off`;
    cta = "Order Online Now";
  } else {
    // Facebook
    primaryText = `Attention ${target}! 👋 Are you looking for a better way to experience ${input.productDescription || pName}?\n\nIntroducing ${pName} - the ultimate solution engineered to give you effortless results.\n\nWhy customers love ${pName}:\n✔ ${features}\n✔ Top-rated quality designed for longevity\n✔ Risk-free 30-day money-back guarantee\n\n${emojis} Special Offer: Order in the next 24 hours to claim 20% OFF plus free worldwide shipping!`;
    headline = `Stop Searching! ${pName} Is Finally Here!`;
    cta = "Claim Your Discount";
  }

  return {
    primaryText,
    headline,
    description: `Join 10,000+ satisfied customers. Fast Shipping & 30-Day Guarantee.`,
    cta,
    variations: [
      {
        headline: `Why ${target} are switching to ${pName}`,
        primaryText: `Tired of outdated alternatives? ${pName} is engineered with ${features} to bring you unmatched comfort and performance. Try it today risk-free!`,
        cta: "Shop Special Deal",
      },
      {
        headline: `Limited Time: Save 20% on ${pName}`,
        primaryText: `Don't miss out on the #1 rated ${pName}. Built specifically for ${target} who demand the absolute best quality.`,
        cta: "Claim Offer Now",
      },
    ],
    marketingAngle: `Targets ${target} using a high-converting ${tone.toLowerCase()} value proposition emphasizing ${features} and urgency.`,
    hashtags: [
      `#${pName.replace(/\s+/g, "")}`,
      "#EcommerceCopy",
      `#${platform.replace(/\s+/g, "")}Ads`,
      "#TrendingNow",
      "#BestorespeaceAI",
    ],
  };
}

function generateProductDescriptionFallback(input: ProductDescriptionInput): ProductDescriptionOutput {
  const pName = input.productName || "Ultra Premium Product";
  const target = input.targetAudience || "discerning customers";
  const features = input.productFeatures || "High quality construction and ergonomic design";
  const benefits = input.productBenefits || "Saves time, boosts confidence, and delivers flawless results";

  return {
    productTitle: `${pName} - Premium Quality & Performance for ${target}`,
    shortDescription: `Elevate your everyday routine with ${pName}. Expertly engineered to provide ${benefits}, this essential solution offers unmatched performance and lasting value.`,
    longDescription: `Introducing ${pName}, the ultimate blend of innovation, style, and effortless functionality.\n\nDesigned from the ground up for ${target}, ${pName} solves your everyday challenges by delivering ${benefits}. Whether you are looking for superior quality or instant convenience, every aspect of this product has been carefully refined to exceed your expectations.\n\nCrafted with premium grade materials and state-of-the-art construction, ${pName} ensures incredible reliability day after day. Join thousands of happy customers who have upgraded their lifestyle today.`,
    keyBenefits: [
      `Maximum Efficiency: Built with ${features} to streamline your routine.`,
      `Proven Satisfaction: Backed by thousands of positive customer experiences.`,
      `Superior Quality: Made from premium components designed to withstand daily use.`,
      `Risk-Free Purchase: Enjoy full peace of mind with our 30-day money-back guarantee.`,
    ],
    bulletPoints: [
      `Key Feature: ${features}`,
      `Target Benefit: Unlocks ${benefits}`,
      `Ergonomic & Intuitive: Designed for effortless everyday use by ${target}`,
      `Complete Guarantee: Includes fast track shipping and dedicated 24/7 customer support`,
    ],
    cta: "Add to Cart - Claim 20% Off Today",
    seoMetaDescription: `Buy ${pName} online. ${features}. Perfect for ${target}. Get free shipping & 30-day money-back guarantee today!`,
  };
}
