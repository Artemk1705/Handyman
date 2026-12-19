"use client";

import { LeftFootbar } from "@/components/footbarContent/left-side";
import { RightFootbar } from "@/components/footbarContent/right-side";
import { SITE_CONFIG } from "@/config/site";
import Link from "next/link";
import React from "react";
import Image from "next/image";

function Footer() {
  return (
    <div className="w-full overflow-x-hidden">
      <div className="text-center py-8 px-4 text-white uppercase font-medium text-lg sm:text-xl company-blue-bg">
        Your Trusted Partner in Remodeling &amp; Renovation Services{" "}
        <a
          href={SITE_CONFIG.phoneHref}
          className="underline"
          onClick={() => {
            window.gtag?.("event", "conversion", {
              send_to: SITE_CONFIG.googleAdsCallConversion,
            });
            window.oaiq?.(
              "measure",
              "custom",
              { type: "custom" },
              { custom_event_name: "phone" }
            );
          }}
        >
          {SITE_CONFIG.phoneDisplay}
        </a>
      </div>
      <div className="flex xl:flex-row flex-col justify-evenly company-yellow-bg w-full py-10">
        <LeftFootbar />

        <div className="logo_block">
          <Image
            src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
            alt="Hritsev Remodel logo"
            width={175}
            height={150}
          />
        </div>
        <RightFootbar />
      </div>
      <div className="w-full flex flex-col xl:flex-row justify-evenly items-center text-center px-4 pt-5 pb-20 lg:pb-8 text-white company-blue-bg uppercase font-medium text-xs sm:text-sm gap-2">
        <div className="">
          © 2026 {SITE_CONFIG.legalName}. All Rights Reserved.
        </div>
        <div className="flex flex-col xl:flex-row justify-evenly w-full xl:w-auto">
          <div className="flex justify-evenly xl:w-80 w-full max-w-xs mx-auto underline text-sm py-2 xl:py-0">
            <Link href="/sitemap">Sitemap</Link>
            <Link href="/policy">Privacy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
