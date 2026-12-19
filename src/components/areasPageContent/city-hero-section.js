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
      className="relative w-full min-h-[360px] sm:min-h-[430px] lg:min-h-[480px] bg-cover bg-center flex items-center justify-center px-4 py-10 sm:py-14 overflow-hidden"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75 z-10" />

      <div className="relative z-20 w-full max-w-3xl mx-auto flex flex-col items-center text-center text-white">
        <a
          href="#reviews"
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#112e4d]/85 border border-[#f4a245]/50 text-white text-xs sm:text-sm font-semibold hover:bg-[#112e4d] transition mb-4"
        >
          <span className="text-[#f4a245]">★★★★★</span>
          <span>
            {SITE_CONFIG.googleRating} ({SITE_CONFIG.googleReviewCount} Reviews)
          </span>
        </a>

        <h1 className="font-header company-yellow text-3xl sm:text-5xl md:text-6xl uppercase text-shadow-lg leading-tight mb-3">
          {title}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-white/90 font-medium mb-6">
          Registered &amp; Insured FL LLC &middot;{" "}
          <span className="text-[#f4a245] font-bold">15% Off Labor</span>
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={firePhoneConversion}
            className="px-7 py-3.5 rounded-xl company-yellow-bg text-[#112e4d] font-bold uppercase text-sm tracking-wide shadow-lg hover:opacity-95 transition text-center"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            href="#estimate-form"
            className="px-7 py-3.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/50 text-white font-bold uppercase text-sm tracking-wide hover:bg-white/25 transition text-center"
          >
            Get Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
