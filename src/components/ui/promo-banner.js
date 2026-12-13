"use client";

import Link from "next/link";

const PROMO_EXPIRY_MS = Date.parse("2027-01-01T05:00:00Z");

export function PromoBanner() {
  if (Date.now() > PROMO_EXPIRY_MS) return null;

  return (
    <div
      role="region"
      aria-label="Year-End Promotion"
      className="w-screen bg-[#112e4d] text-white border-b border-white/15 px-4 py-2.5 text-center"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm">
        <span className="inline-block bg-[#f4a245] text-[#112e4d] font-bold uppercase tracking-wider text-[11px] px-2.5 py-0.5 rounded-full">
          Year-End Offer
        </span>
        <span className="font-medium">
          <strong>15% Off Labor</strong> on projects booked before December 31
        </span>
        <Link
          href="/#estimate-form"
          className="font-bold text-[#f4a245] underline underline-offset-4 hover:text-white transition"
        >
          Book Free Estimate →
        </Link>
      </div>
    </div>
  );
}
