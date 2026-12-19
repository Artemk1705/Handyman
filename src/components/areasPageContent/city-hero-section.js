"use client";

import { SITE_CONFIG } from "@/config/site";

function firePhoneConversion() {
  window.oaiq?.(
    "measure",
    "custom",
    { type: "custom" },
    { custom_event_name: "phone" }
  );
  window.gtag?.("event", "conversion", {
    send_to: SITE_CONFIG.googleAdsCallConversion,
  });
}

export function CityHeroSection({ title, backgroundImage }) {
  return (
    <section
      className="relative w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[520px] bg-cover bg-center flex items-center justify-center px-4 py-12 sm:py-16 overflow-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75 z-10" />

      <div className="relative z-20 w-full max-w-4xl mx-auto flex flex-col items-center text-center text-white">
        <a
          href="#reviews"
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-1.5 rounded-full bg-[#112e4d]/90 border border-[#f4a245]/60 text-white text-xs sm:text-sm font-semibold hover:bg-[#112e4d] transition mb-5 shadow-md"
        >
          <span className="text-[#f4a245] tracking-tight">★★★★★</span>
          <span>
            {SITE_CONFIG.googleRating} ({SITE_CONFIG.googleReviewCount} Google
            Reviews)
          </span>
          <span className="text-white/40 hidden sm:inline">•</span>
          <span className="text-[#f4a245] underline underline-offset-2">
            Read Reviews
          </span>
        </a>

        <h1 className="font-header company-yellow text-3xl sm:text-5xl md:text-6xl lg:text-7xl uppercase text-shadow-lg leading-tight mb-4">
          {title}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-white/90 font-medium max-w-2xl mb-7">
          Registered &amp; Insured FL LLC &middot; Home Remodeling, Painting,
          Flooring &amp; Trim &middot;{" "}
          <span className="text-[#f4a245] font-bold">
            15% Off Labor Through Dec 31
          </span>
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 w-full max-w-xl sm:max-w-none">
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={firePhoneConversion}
            className="px-6 py-3.5 rounded-xl company-yellow-bg text-[#112e4d] font-bold uppercase text-sm tracking-wide shadow-lg hover:opacity-95 transition text-center"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            href={SITE_CONFIG.smsHref}
            onClick={firePhoneConversion}
            className="px-6 py-3.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/50 text-white font-bold uppercase text-sm tracking-wide hover:bg-white/25 transition text-center"
          >
            Text Us a Photo
          </a>
          <a
            href="#estimate-form"
            className="px-6 py-3.5 rounded-xl bg-[#112e4d]/90 border border-white/30 text-white font-bold uppercase text-sm tracking-wide hover:bg-[#112e4d] transition text-center"
          >
            Get Free Estimate &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
