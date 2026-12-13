import Link from "next/link";
import { footerAreas } from "@/data/cities/city-service";

export function AreasService() {
  return (
    <section className="w-screen company-blue-bg py-16 px-4 text-white">
      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
          Service Areas
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold uppercase mb-3">
          Proudly Serving Florida&apos;s Gulf Coast
        </h2>
        <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto mb-10">
          From Tampa Bay and St. Petersburg to Bradenton, Sarasota, and Venice
          &mdash; choose your city below to explore local remodeling and
          handyman services.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {footerAreas.map((area) => (
            <Link
              href={`/areas/${area.slug}`}
              key={area.slug}
              className="px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-sm sm:text-base hover:bg-[#f4a245] hover:text-[#112e4d] hover:border-[#f4a245] transition"
            >
              {area.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
