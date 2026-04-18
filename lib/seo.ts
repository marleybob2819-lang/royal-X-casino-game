import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.royalxcasino.com";

interface SEOProps {
  title:          string;
  description:    string;
  keywords?:      string;
  path?:          string;
  type?:          "website" | "article";
  image?:         string;
  datePublished?: string;
  dateModified?:  string;
  author?:        string;
}

export function buildMetadata({
  title,
  description,
  keywords,
  path = "/",
  type = "website",
  image = "/images/Royalx-casino-Game-Apk.webp",
  datePublished,
  dateModified,
  author,
}: SEOProps): Metadata {
  const url      = `${BASE_URL}${path}`;
  const imageUrl = `${BASE_URL}${image}`;

  return {
    title,
    description,
    keywords,
    authors:  author ? [{ name: author }] : [{ name: "Royal X Casino" }],
    category: "Gaming",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: "Royal X Casino",
      locale: "en_PK",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      ...(datePublished && { publishedTime: datePublished }),
      ...(dateModified  && { modifiedTime:  dateModified  }),
      ...(author        && { authors:        [author]      }),
    },
    twitter: {
      card:   "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    other: {
      "geo.region":    "PK",
      "geo.placename": "Pakistan",
      language:        "English",
      "revisit-after": "3 days",
      rating:          "General",
    },
  };
}

// ─── WEBSITE SCHEMA ───────────────────────────────────────────────────────────
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type":    "WebSite",
    "@id":      `${BASE_URL}/#website`,
    url:        `${BASE_URL}/`,
    name:       "Royal X Casino",
    description:"Pakistan's No.1 real money gaming platform — play & win instantly",
    inLanguage: "en-PK",
    publisher:  { "@id": `${BASE_URL}/#organization` },
  };
}

// ─── ORGANIZATION SCHEMA ──────────────────────────────────────────────────────
export function organizationSchema() {
  return {
    "@context":    "https://schema.org",
    "@type":       "Organization",
    "@id":         `${BASE_URL}/#organization`,
    name:          "Royal X Casino",
    alternateName: ["RoyalX Casino", "Royal X"],
    url:           `${BASE_URL}/`,
    foundingDate:  "2020",
    description:   "Royal X Casino is Pakistan's most trusted real-money gaming platform offering 100+ games including Teen Patti, Aviator, Dragon Tiger, Crash, Slots, and Live Casino tables.",
    logo: {
      "@type":  "ImageObject",
      url:      `${BASE_URL}/images/Royalx-casino-Game-Apk.webp`,
      width:    1200,
      height:   630,
    },
    areaServed:  ["PK"],
    knowsAbout:  ["Online Casino", "Real Money Gaming", "Teen Patti", "Aviator", "Dragon Tiger", "JazzCash Payments", "EasyPaisa Payments"],
    numberOfEmployees: { "@type": "QuantitativeValue", value: 50 },
    contactPoint: [
      {
        "@type":             "ContactPoint",
        contactType:         "customer support",
        availableLanguage:   ["English", "Urdu"],
        contactOption:       "TollFree",
      },
    ],
    sameAs: [],
  };
}

// ─── SOFTWARE APPLICATION SCHEMA ──────────────────────────────────────────────
export function softwareApplicationSchema(downloadUrl?: string) {
  return {
    "@context":           "https://schema.org",
    "@type":              "MobileApplication",
    name:                 "Royal X Casino",
    alternateName:        "RoyalX Casino APK",
    operatingSystem:      ["Android", "iOS"],
    applicationCategory:  "GameApplication",
    applicationSubCategory: "Casino",
    countriesSupported:   "PK",
    inLanguage:           ["en", "ur"],
    ...(downloadUrl && downloadUrl !== "#download" && { downloadUrl }),
    offers: {
      "@type":         "Offer",
      price:           "0",
      priceCurrency:   "PKR",
      availability:    "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type":       "AggregateRating",
      ratingValue:   "4.8",
      reviewCount:   "180000",
      bestRating:    "5",
      worstRating:   "1",
    },
    softwareVersion:    "v2.54.1",
    fileSize:           "9 MB",
    memoryRequirements: "2 GB RAM",
    storageRequirements:"50 MB",
    description:        "Pakistan's No.1 real money gaming app — play Teen Patti, Aviator, Dragon Tiger, Crash, Slots and 100+ games. Win real cash via Easypaisa & JazzCash.",
    screenshot:         `${BASE_URL}/images/Royalxcasino-Games.webp`,
    featureList: [
      "100+ real money games",
      "Instant Easypaisa & JazzCash withdrawals",
      "Daily login bonuses",
      "VIP tier rewards up to 10%",
      "30% referral commission",
      "SSL encrypted transactions",
      "Lucky Draw jackpots up to 10 million PKR",
      "24/7 customer support in English and Urdu",
    ],
  };
}

// ─── FAQ SCHEMA ───────────────────────────────────────────────────────────────
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context":  "https://schema.org",
    "@type":     "FAQPage",
    mainEntity:  faqs.map((f) => ({
      "@type": "Question",
      name:    f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

// ─── HOW-TO SCHEMA ────────────────────────────────────────────────────────────
export function howToSchema() {
  return {
    "@context":   "https://schema.org",
    "@type":      "HowTo",
    name:         "How to Download and Install Royal X Casino APK",
    description:   "Step-by-step guide to download and install the Royal X Casino APK on Android in under 2 minutes.",
    totalTime:    "PT2M",
    tool: [{ "@type": "HowToTool", name: "Android smartphone (Android 5.0+)" }],
    step: [
      { "@type": "HowToStep", position: 1, name: "Download the APK",          text: "Tap the Download button on the official Royal X Casino website to save the APK file to your device." },
      { "@type": "HowToStep", position: 2, name: "Enable Unknown Sources",    text: "Open Settings → Security or Privacy → enable 'Install from Unknown Sources' for your browser." },
      { "@type": "HowToStep", position: 3, name: "Open File Manager",         text: "Open your file manager, navigate to the Downloads folder, and locate the Royal X Casino APK file." },
      { "@type": "HowToStep", position: 4, name: "Install the Application",   text: "Tap the APK file and follow on-screen prompts. Installation completes in under 15 seconds." },
      { "@type": "HowToStep", position: 5, name: "Register and Start Playing",text: "Launch the app, create your free account, deposit via Easypaisa or JazzCash, and claim your 100% welcome bonus." },
    ],
  };
}

// ─── BLOG POST SCHEMA ─────────────────────────────────────────────────────────
export function blogPostSchema({
  title, description, datePublished, dateModified, author, authorTitle, slug,
}: {
  title: string; description: string; datePublished: string;
  dateModified: string; author: string; authorTitle: string; slug: string;
}) {
  return {
    "@context":      "https://schema.org",
    "@type":         "BlogPosting",
    headline:        title,
    url:             `${BASE_URL}/blog/${slug}`,
    datePublished,
    dateModified,
    author: {
      "@type":    "Person",
      name:       author,
      jobTitle:   authorTitle,
      worksFor:   { "@type": "Organization", name: "Royal X Casino" },
    },
    publisher:    { "@id": `${BASE_URL}/#organization` },
    description,
    inLanguage:   "en",
    isPartOf:     { "@id": `${BASE_URL}/#website` },
  };
}

// ─── BREADCRUMB SCHEMA ────────────────────────────────────────────────────────
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type":    "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type":    "ListItem",
      position:   i + 1,
      name:       item.name,
      item:       `${BASE_URL}${item.url}`,
    })),
  };
}

// ─── ITEM LIST SCHEMA (for game categories) ───────────────────────────────────
export function itemListSchema(items: { name: string; url: string; position: number }[]) {
  return {
    "@context": "https://schema.org",
    "@type":    "ItemList",
    itemListElement: items.map((item) => ({
      "@type":    "ListItem",
      position:   item.position,
      name:       item.name,
      url:        `${BASE_URL}${item.url}`,
    })),
  };
}

export { BASE_URL };
