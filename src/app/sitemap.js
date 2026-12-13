import { SERVICES_PAGES } from "@/constants/services-pages";
import { CITIES_PAGES } from "@/constants/city-pages";
import { NEWS_POSTS } from "@/data/news/posts";

const BASE_URL = "https://hrtisevremodel.com";

export default function sitemap() {
  const now = new Date();

  const staticPages = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/areas`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/schedule`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages = Object.keys(SERVICES_PAGES).map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const cityPages = Object.keys(CITIES_PAGES)
    .filter((key) => key !== "areas")
    .map((city) => ({
      url: `${BASE_URL}/areas/${city}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const newsPages = NEWS_POSTS.map((post) => ({
    url: `${BASE_URL}/news/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...servicePages, ...cityPages, ...newsPages];
}
