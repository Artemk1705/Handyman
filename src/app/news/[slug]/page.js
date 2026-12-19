import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { NEWS_POSTS, getPostBySlug } from "@/data/news/posts";
import { EstimateForm } from "@/components/ui/estimate-form";
import { SITE_CONFIG } from "@/config/site";

export async function generateStaticParams() {
  return NEWS_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/news/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${post.title} | Hritsev Remodel`,
      description: post.excerpt,
      url: `/news/${post.slug}`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return notFound();

  const relatedPosts = NEWS_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    3
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `https://hrtisevremodel.com${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: "https://hrtisevremodel.com",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      logo: {
        "@type": "ImageObject",
        url: "https://hrtisevremodel.com/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp",
      },
    },
    mainEntityOfPage: `https://hrtisevremodel.com/news/${post.slug}`,
  };

  return (
    <main className="w-full overflow-x-hidden bg-neutral-100 company-blue-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 py-8 sm:py-14">
        <div className="mb-6">
          <Link
            href="/news"
            className="text-sm font-semibold text-[#112e4d] hover:text-[#f4a245] hover:underline"
          >
            &larr; Back to All Guides
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-neutral-200 overflow-hidden">
          <div className="relative h-52 sm:h-80 md:h-96 w-full bg-neutral-200">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className={`object-cover ${post.imagePosition || "object-center"}`}
            />
          </div>

          <div className="p-5 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-4">
              <span className="company-yellow-bg company-blue-text uppercase px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-neutral-500">
                {post.date} &middot; {post.readTime}
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight mb-5 text-[#112e4d] break-words">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-8 pb-6 border-b border-neutral-200">
              {post.excerpt}
            </p>

            {post.projectImages?.length ? (
              <div className="mb-10">
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wide mb-4 text-[#112e4d]">
                  Real Project Before &amp; After
                </h2>
                <div
                  className={`grid grid-cols-1 ${
                    post.projectImages.length > 1 ? "md:grid-cols-2" : ""
                  } gap-6`}
                >
                  {post.projectImages.map((img, idx) => (
                    <figure
                      key={idx}
                      className="bg-neutral-50 rounded-xl border border-neutral-200 overflow-hidden shadow-sm"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={864}
                        height={1152}
                        className="w-full h-auto object-cover"
                      />
                      {img.caption ? (
                        <figcaption className="p-3.5 text-xs sm:text-sm text-neutral-600 leading-snug">
                          {img.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="space-y-8">
              {post.sections.map((section, idx) => (
                <section key={idx}>
                  <h2 className="text-xl sm:text-2xl font-bold mb-3 text-[#112e4d]">
                    {section.heading}
                  </h2>
                  <p className="text-neutral-700 leading-relaxed text-base">
                    {section.text}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-xl bg-neutral-100 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-[#112e4d] mb-1">
                  Looking for {post.serviceName} in Florida?
                </h3>
                <p className="text-sm text-neutral-600">
                  Serving Tampa, St. Petersburg, Clearwater, Bradenton,
                  Sarasota &amp; Venice.
                </p>
              </div>
              <Link
                href={`/services/${post.serviceSlug}`}
                className="w-full sm:w-auto text-center px-5 py-3 rounded-xl company-blue-bg text-white font-bold uppercase text-xs sm:text-sm whitespace-nowrap hover:opacity-95 transition"
              >
                View Service Page
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold uppercase mb-5 text-[#112e4d]">
            More Home Improvement Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/news/${rel.slug}`}
                className="bg-white rounded-xl border border-neutral-200 p-5 shadow-sm hover:shadow-md transition"
              >
                <span className="text-xs font-bold uppercase text-[#f4a245]">
                  {rel.category}
                </span>
                <h3 className="font-bold text-sm text-[#112e4d] mt-1 leading-snug">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <EstimateForm
        defaultService={post.serviceName}
        title="Get Your Free Estimate"
      />
    </main>
  );
}
