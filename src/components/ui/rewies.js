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
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1 === reviews.length ? 0 : prev + 1));
  };

  const currentReview = reviews[currentIndex];

  return (
    <section className="block_reviews w-screen company-blue-bg py-14 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="text-white mb-8">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            {SITE_CONFIG.googleRating} ★ Rated on Google ({SITE_CONFIG.googleReviewCount} Reviews)
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold uppercase">
            See Why Our Customers Trust Us
          </h2>
        </div>

        <div className="w-full bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-6 py-8 sm:px-10 sm:py-10 shadow-xl flex flex-col items-center justify-between min-h-[300px]">
          <div className="w-40 mb-4">
            <Stars />
          </div>

          {currentReview.highlight ? (
            <span className="text-xs uppercase tracking-wider font-bold text-[#f4a245] mb-3">
              {currentReview.highlight}
            </span>
          ) : null}

          <p className="text-base sm:text-xl text-white leading-relaxed max-w-3xl mb-6">
            &ldquo;{currentReview.text}&rdquo;
          </p>

          <div className="text-[#f4a245] font-bold text-lg sm:text-xl">
            — {currentReview.name}
          </div>

          <div className="flex items-center gap-4 mt-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="px-4 py-2 rounded-full border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition cursor-pointer"
            >
              &larr; Prev
            </button>
            <span className="text-xs text-white/70 font-semibold">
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
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <a
            href={SITE_CONFIG.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl company-yellow-bg company-blue-text font-bold uppercase text-xs sm:text-sm hover:opacity-95 transition"
          >
            Read All Google Reviews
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
