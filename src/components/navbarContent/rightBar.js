"use client";

import Link from "next/link";

export function RightNav() {
  return (
    <div className="flex justify-end font-semibold w-screen pr-15 py-4">
      <a
        className="nav_right_link_container text-lg xl:text-base"
        href="tel:+15626436373"
        onClick={() => {
          // Google Ads
          window.gtag?.("event", "conversion", {
            send_to: "AW-18199502292/kiCoCP60vrscENS7meZD",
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
        Call today +1 (562) 643-6373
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