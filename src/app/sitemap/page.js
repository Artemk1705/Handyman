import { SitemapContent } from "./sitemap-content";

export const metadata = {
  title: "Sitemap",
  description:
    "Browse all pages, remodeling and handyman services, and Florida service areas for Hritsev Remodel across Tampa Bay, Sarasota, and Venice.",
  alternates: {
    canonical: "/sitemap",
  },
};

export default function Sitemap() {
  return <SitemapContent />;
}
