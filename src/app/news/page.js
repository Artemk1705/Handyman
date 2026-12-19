import Link from "next/link";
import Image from "next/image";
import { NEWS_POSTS } from "@/data/news/posts";
import { EstimateForm } from "@/components/ui/estimate-form";

export const metadata = {
  title: "Home Remodeling Guides & Local Tips",
  description:
    "Practical remodeling, flooring, painting, drywall, kitchen, bathroom, and handyman guides for Florida homeowners across Tampa Bay, Sarasota, and Venice.",
  alternates: {
    canonical: "/news",
  },
};

export default function PostsPage() {
  return (
    <main className="w-full overflow-x-hidden bg-neutral-100 company-blue-text">
      <section className="max-w-6xl mx-auto px-4 py-8 sm:py-14">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            Tampa Bay, Sarasota &amp; Venice Blog
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold uppercase mb-3 leading-tight">
            Remodeling Tips &amp; Project Guides
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm sm:text-base">
            Helpful advice on flooring, drywall, painting, kitchen and bathroom
            updates, and home repairs built for Florida homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl shadow-md border border-neutral-200 overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            >
              <Link href={`/news/${post.slug}`} className="block">
                <div className="relative h-52 w-full bg-neutral-200">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className={`object-cover ${post.imagePosition || "object-center"}`}
                  />
                  <span className="absolute top-3 left-3 company-yellow-bg company-blue-text text-xs font-bold uppercase px-2.5 py-1 rounded-full shadow">
                    {post.category}
                  </span>
                </div>
              </Link>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="text-xs text-neutral-500 mb-2">
                  {post.date} &middot; {post.readTime}
                </div>
                <h2 className="text-lg font-bold leading-snug mb-3 text-[#112e4d]">
                  <Link
                    href={`/news/${post.slug}`}
                    className="hover:text-[#f4a245] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed mb-5 flex-1">
                  {post.excerpt}
                </p>
                <Link
                  href={`/news/${post.slug}`}
                  className="inline-flex items-center font-bold text-sm uppercase tracking-wide text-[#112e4d] hover:text-[#f4a245] transition-colors"
                >
                  Read Guide &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EstimateForm title="Need Help With Your Home Project?" />
    </main>
  );
}
