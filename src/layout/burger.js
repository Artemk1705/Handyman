"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const Burger = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleBurger = () => setIsOpen(!isOpen);
  const closeBurger = () => setIsOpen(false);
  const hasInlineReviews =
    pathname === "/" ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/areas");
  const reviewsHref = hasInlineReviews ? "#reviews" : "/#reviews";
  const estimateHref = hasInlineReviews ? "#estimate-form" : "/#estimate-form";

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="relative company-yellow-bg w-full py-2.5 px-4 flex items-center justify-center shadow-sm">
      {/* Бургер */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={toggleBurger}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 flex flex-col space-y-1.5 p-2 cursor-pointer"
      >
        <span className="w-7 h-0.5 company-blue-bg rounded" />
        <span className="w-7 h-0.5 company-blue-bg rounded" />
        <span className="w-7 h-0.5 company-blue-bg rounded" />
      </button>

      {/* Центр — только компактный логотип */}
      <Link href="/" className="flex items-center justify-center">
        <Image
          src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
          width={44}
          height={55}
          className="object-contain"
          alt="Hritsev Remodel Logo"
        />
      </Link>

      {/* Затемнение */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeBurger}
      />

      {/* Боковое меню */}
      <div
        className={`fixed top-0 left-0 w-4/5 max-w-sm h-full bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-end p-5 border-b">
          <Link
            href="/"
            onClick={closeBurger}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <Image
              className="object-contain"
              src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
              width={48}
              height={60}
              alt="Hritsev Remodel Logo"
            />
          </Link>

          <button
            type="button"
            aria-label="Close menu"
            onClick={closeBurger}
            className="text-3xl leading-none font-bold company-blue-text p-1 cursor-pointer"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-col text-start space-y-5 p-6 uppercase company-blue-text">
          <Link
            href="/"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            Main
          </Link>

          <Link
            href="/services"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            Services
          </Link>

          <Link
            href="/areas"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            Our Areas
          </Link>

          <a
            href={reviewsHref}
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            Reviews (5.0 ★)
          </a>

          <Link
            href="/about"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            About Us
          </Link>

          <Link
            href="/news"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            News
          </Link>

          <Link
            href="/contact"
            onClick={closeBurger}
            className="text-lg font-semibold hover:underline"
          >
            Contact
          </Link>

          <a
            href={estimateHref}
            onClick={closeBurger}
            className="pt-2 text-lg font-bold company-yellow hover:underline"
          >
            Get Free Estimate
          </a>
        </div>
      </div>
    </div>
  );
};

export default Burger;
