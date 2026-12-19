"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ContactButton } from "@/components/ui/contact-button";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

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
    <div className="relative company-yellow-bg w-full py-4 px-4 flex items-center justify-center">
      {/* Бургер */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={toggleBurger}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex flex-col space-y-1.5 p-2 cursor-pointer"
      >
        <span className="w-8 h-1 company-blue-bg rounded" />
        <span className="w-8 h-1 company-blue-bg rounded" />
        <span className="w-8 h-1 company-blue-bg rounded" />
      </button>

      {/* Центр */}
      <div className="flex flex-col items-center gap-2.5">
        <Link href="/">
          <Image
            src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
            width={52}
            height={65}
            className="object-contain"
            alt="Hritsev Remodel Logo"
          />
        </Link>

        <Button variant="blur">
          <Link className="uppercase text-xs xl:text-base" href="/areas">
            OUR AREAS
          </Link>
        </Button>

        <ContactButton
          type="call"
          variant="call"
          text={`CALL US ${SITE_CONFIG.phoneDisplay}`}
          href={SITE_CONFIG.phoneHref}
        />
      </div>

      {/* Затемнение */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeBurger}
      />

      {/* Боковое меню */}
      <div
        className={`fixed top-0 left-0 w-4/5 max-w-sm h-full bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-between items-center p-6 border-b">
          <div className="w-full flex justify-between items-center">
            <Link href="/">
              <Image
                className="absolute top-1 left-1/2 -translate-x-1/2 object-contain"
                src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
                width={57}
                height={72}
                alt="Hritsev Remodel Logo"
              />
            </Link>

            <button onClick={closeBurger} className="text-2xl font-bold">
              &times;
            </button>
          </div>
        </div>

        <div className="flex flex-col text-start space-y-6 p-6 uppercase company-blue-text">
          <Link
            href="/"
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            Main
          </Link>

          <Link
            href="/services"
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            Services
          </Link>

          <a
            href={reviewsHref}
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            Reviews (5.0 ★)
          </a>

          <Link
            href="/about"
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            About Us
          </Link>

          <Link
            href="/news"
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            News
          </Link>

          <Link
            href="/contact"
            onClick={closeBurger}
            className="text-xl font-semibold hover:underline"
          >
            Contact
          </Link>

          <a
            href={estimateHref}
            onClick={closeBurger}
            className="text-xl font-bold company-yellow hover:underline"
          >
            Get Free Estimate
          </a>
        </div>
      </div>
    </div>
  );
};

export default Burger;
