"use client";

import { useEffect, useState } from "react";
import { ContactButton } from "../ui/contact-button";
import { SITE_CONFIG } from "@/config/site";

export function MainPageHero() {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const start = () => setMountVideo(true);
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(start, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-screen min-h-[580px] h-[82vh] md:h-[88vh] flex items-center justify-center overflow-hidden">
      {/* Мгновенный фон для быстрого LCP */}
      <img
        src="/images/hero-sections/general-sarasota-renovation-tampa.webp"
        alt="Home remodeling and renovation services from Tampa Bay to Sarasota and Venice, FL"
        fetchPriority="high"
        width={1536}
        height={1024}
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Сжатое 720p fast-start видео (3.17 MB) с плавным появлением */}
      {mountVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source
            src="/videos/home-remodeling-handyman-sarasota-tampa-hero.mp4"
            type="video/mp4"
          />
        </video>
      )}
      {/* Затемнение */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35 z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45 z-10 pointer-events-none" />

      {/* Контент */}
      <div className="title_main_text_container">
        <div
          className="
            absolute
            top-1/2
            left-1/2
            -translate-x-1/2
            -translate-y-1/2

            flex
            flex-col
            items-center
            text-center

            w-[90%]
            text-white
            cursor-default
            z-20

            xl:top-[115px]
            xl:left-[25px]
            xl:translate-x-0
            xl:translate-y-0

            xl:items-start
            xl:text-left
            xl:w-auto

            2xl:top-[27%]
          "
        >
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
          <div className="mb-6 sm:mb-8 flex flex-wrap gap-3 sm:gap-4 justify-center xl:justify-start w-full">
            <ContactButton
              type="estimate"
              variant="navblur"
              text="GET ESTIMATE"
              href="#estimate-form"
            />
            <ContactButton
              type="sms"
              variant="navblur"
              text="TEXT A PHOTO"
              href={SITE_CONFIG.smsHref}
              className="min-[1400px]:hidden"
            />
            <ContactButton
              type="call"
              variant="navblur"
              text={`CALL ${SITE_CONFIG.phoneDisplay}`}
              href={SITE_CONFIG.phoneHref}
              className="hidden min-[1400px]:inline-block"
            />
          </div>
          <h1 className="font-header company-yellow text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl uppercase text-shadow-lg">
            your local, trusted
            <br />
            remodeling
            <br />&amp;
            <br />
            renovation services
          </h1>
        </div>
      </div>
    </div>
  );
}
