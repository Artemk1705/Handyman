"use client";

import { usePathname } from "next/navigation";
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

export function MobileStickyBar() {
  const pathname = usePathname();
  const hasInlineForm =
    pathname === "/" ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/areas") ||
    pathname.startsWith("/news");

  const estimateHref = hasInlineForm ? "#estimate-form" : "/#estimate-form";

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#112e4d]/95 backdrop-blur-md border-t border-white/15 shadow-[0_-4px_20px_rgba(0,0,0,0.25)] px-2.5 py-2"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="max-w-lg mx-auto grid grid-cols-3 gap-2">
        <a
          href={SITE_CONFIG.phoneHref}
          onClick={firePhoneConversion}
          className="flex items-center justify-center py-2.5 px-2 rounded-xl bg-white text-[#112e4d] font-bold text-xs sm:text-sm uppercase tracking-wide text-center shadow-sm active:scale-[0.98] transition"
        >
          Call Now
        </a>
        <a
          href={SITE_CONFIG.smsHref}
          onClick={firePhoneConversion}
          className="flex items-center justify-center py-2.5 px-2 rounded-xl border border-white/40 bg-white/10 text-white font-bold text-xs sm:text-sm uppercase tracking-wide text-center active:scale-[0.98] transition"
        >
          Text Photo
        </a>
        <a
          href={estimateHref}
          className="flex items-center justify-center py-2.5 px-2 rounded-xl company-yellow-bg text-[#112e4d] font-bold text-xs sm:text-sm uppercase tracking-wide text-center shadow-sm active:scale-[0.98] transition"
        >
          Estimate
        </a>
      </div>
    </div>
  );
}
