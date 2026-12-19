"use client";

import Link from "next/link";

const PROMO_EXPIRY_MS = Date.parse("2027-01-01T05:00:00Z");

export function PromoBanner() {
  if (Date.now() > PROMO_EXPIRY_MS) return null;

  return (
    <div
      role="region"
      aria-label="Year-End Promotion"
      className="w-full bg-[#112e4d] text-white border-b border-white/15 px-3 py-1.5 sm:py-2.5 text-center"
    >
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px] sm:text-sm leading-snug">
        <span className="hidden sm:inline-block bg-[#f4a245] text-[#112e4d] font-bold uppercase tracking-wider text-[11px] px-2.5 py-0.5 rounded-full">
          Year-End Offer
        </span>
        <span className="font-medium">
          <strong>15% Off Labor</strong> through Dec 31
        </span>
        <Link
          href="/#estimate-form"
          className="font-bold text-[#f4a245] underline underline-offset-4 hover:text-white transition whitespace-nowrap"
        >
          Free Estimate →
        </Link>
      </div>
    </div>
  );
}
