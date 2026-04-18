import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.royalxcasino.com";

const SITE_UPDATED = "2026-04-19T00:00:00.000Z";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url:             `${BASE_URL}`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "daily",
      priority:        1.0,
    },
    {
      url:             `${BASE_URL}/blog`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "weekly",
      priority:        0.9,
    },
    {
      url:             `${BASE_URL}/blog/download-royalx-casino-apk`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-deposit-and-withdrawal`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-for-pc`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/top-royalx-casino-games`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-tips`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-account-registration`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-safety-in-pakistan`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-latest-version-2026`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/blog/royalx-casino-about-us`,
      lastModified:    "2026-04-09T00:00:00.000Z",
      changeFrequency: "monthly",
      priority:        0.8,
    },
    {
      url:             `${BASE_URL}/about`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "monthly",
      priority:        0.7,
    },
    {
      url:             `${BASE_URL}/contact`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "monthly",
      priority:        0.7,
    },
    {
      url:             `${BASE_URL}/privacy`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "yearly",
      priority:        0.6,
    },
    {
      url:             `${BASE_URL}/terms`,
      lastModified:    SITE_UPDATED,
      changeFrequency: "yearly",
      priority:        0.6,
    },
  ];
}
