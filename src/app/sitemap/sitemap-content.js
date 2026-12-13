import Link from "next/link";
import { SERVICES_PAGES } from "@/constants/services-pages";
import { footerAreas } from "@/data/cities/city-service";
import { NEWS_POSTS } from "@/data/news/posts";
import { SITE_CONFIG } from "@/config/site";

const MAIN_PAGES = [
  { href: "/", label: "Home" },
  { href: "/services", label: "All Services" },
  { href: "/areas", label: "Service Areas" },
  { href: "/news", label: "Remodeling Guides & Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact & Free Estimate" },
  { href: "/schedule", label: "Schedule an Estimate" },
  { href: "/policy", label: "Privacy Policy" },
];

export function SitemapContent() {
  const serviceLinks = Object.entries(SERVICES_PAGES).map(([slug, data]) => ({
    href: `/services/${slug}`,
    label: data.title || slug,
  }));

  const cityLinks = footerAreas.map((city) => ({
    href: `/areas/${city.slug}`,
    label: `${city.name}, FL`,
  }));

  return (
    <main className="w-screen bg-neutral-100 py-16 px-4 company-blue-text">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            {SITE_CONFIG.brandName} Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold uppercase mb-3">
            Sitemap
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm sm:text-base">
            Quick access to all remodeling and handyman services, Florida
            service areas, and company pages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="bg-white rounded-2xl shadow-md border border-neutral-200 p-6">
            <h2 className="text-lg font-bold uppercase pb-3 mb-4 border-b-2 border-[#f4a245]">
              Main Pages
            </h2>
            <ul className="space-y-2.5">
              {MAIN_PAGES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm sm:text-base text-[#112e4d] hover:text-[#f4a245] hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow-md border border-neutral-200 p-6">
            <h2 className="text-lg font-bold uppercase pb-3 mb-4 border-b-2 border-[#f4a245]">
              Our Services
            </h2>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm sm:text-base text-[#112e4d] hover:text-[#f4a245] hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow-md border border-neutral-200 p-6">
            <h2 className="text-lg font-bold uppercase pb-3 mb-4 border-b-2 border-[#f4a245]">
              Service Areas
            </h2>
            <ul className="space-y-2.5">
              {cityLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm sm:text-base text-[#112e4d] hover:text-[#f4a245] hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-6 bg-white rounded-2xl shadow-md border border-neutral-200 p-6">
          <h2 className="text-lg font-bold uppercase pb-3 mb-4 border-b-2 border-[#f4a245]">
            Remodeling Guides &amp; Articles
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {NEWS_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/news/${post.slug}`}
                  className="text-sm sm:text-base text-[#112e4d] hover:text-[#f4a245] hover:underline transition-colors"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 bg-[#112e4d] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold uppercase mb-1">
              Ready to Start Your Project?
            </h2>
            <p className="text-sm text-neutral-200">
              Serving Tampa Bay, St. Petersburg, Bradenton, Sarasota &amp;
              Venice, FL.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/#estimate-form"
              className="px-6 py-3 rounded-xl company-yellow-bg company-blue-text font-bold uppercase text-sm hover:opacity-95 transition"
            >
              Get Free Estimate
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="px-6 py-3 rounded-xl border border-white text-white font-bold uppercase text-sm hover:bg-white/10 transition"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
