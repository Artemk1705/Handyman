"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function RightNav() {
  return (
    <div className="flex justify-end font-semibold w-screen pr-15 py-4">
      <a
        className="nav_right_link_container text-lg xl:text-base"
        href={SITE_CONFIG.phoneHref}
        onClick={() => {
          // Google Ads
          window.gtag?.("event", "conversion", {
            send_to: SITE_CONFIG.googleAdsCallConversion,
          });

          // ChatGPT Ads
          window.oaiq?.(
            "measure",
            "custom",
            { type: "custom" },
            { custom_event_name: "phone" }
          );
        }}
      >
        Call today {SITE_CONFIG.phoneDisplay}
      </a>

      <Link
        className="nav_right_link_container text-xs xl:text-base uppercase"
        href="/areas"
      >
        our areas
      </Link>
    </div>
  );
}