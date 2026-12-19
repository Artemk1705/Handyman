"use client";

import React, { useState, useEffect } from "react";
import { Stars } from "@/components/mainPageContent/stars-container";
import { reviews } from "@/data/reviews/review-data";
import { SITE_CONFIG } from "@/config/site";

export const ReviewBlock = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 === reviews.length ? 0 : prev + 1));
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1 === reviews.length ? 0 : prev + 1));
  };

  const visibleDesktopReviews = [0, 1, 2].map(
    (offset) => reviews[(currentIndex + offset) % reviews.length]
  );

  return (
    <section
      id="reviews"
      className="block_reviews w-screen company-blue-bg py-12 sm:py-16 lg:py-20 px-4 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <div className="text-white mb-8 sm:mb-10">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
            {SITE_CONFIG.googleRating} ★ Rated on Google (
            {SITE_CONFIG.googleReviewCount} Verified Reviews)
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase">
            See Why Local Homeowners Trust Us
          </h2>
        </div>

        {/* Mobile: 1 crisp card | Tablet & Desktop: 3 side-by-side cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {visibleDesktopReviews.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className={`${
                idx > 0 ? "hidden md:flex" : "flex"
              } flex-col justify-between bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 sm:p-7 shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-28">
                    <Stars />
                  </div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-white/70">
                    Google Review
                  </span>
                </div>

                {item.highlight ? (
                  <span className="inline-block text-xs uppercase tracking-wider font-bold text-[#f4a245] mb-3">
                    {item.highlight}
                  </span>
                ) : null}

                <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-5">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                <div className="text-[#f4a245] font-bold text-base">
                  — {item.name}
                </div>
                <span className="text-xs text-white/60 font-medium">
                  5.0 ★
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-7">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="px-4 py-2 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition cursor-pointer"
          >
            &larr; Prev
          </button>
          <span className="text-xs text-white/75 font-semibold">
            {currentIndex + 1} / {reviews.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="px-4 py-2 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition cursor-pointer"
          >
            Next &rarr;
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <a
            href={SITE_CONFIG.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl company-yellow-bg company-blue-text font-bold uppercase text-xs sm:text-sm hover:opacity-95 transition"
          >
            Read All {SITE_CONFIG.googleReviewCount} Google Reviews
          </a>
          <a
            href={SITE_CONFIG.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-white text-white font-bold uppercase text-xs sm:text-sm hover:bg-white/10 transition"
          >
            Leave Us a Google Review
          </a>
        </div>
      </div>
    </section>
  );
};
