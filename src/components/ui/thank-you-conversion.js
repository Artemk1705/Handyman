"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/config/site";

export function ThankYouConversion() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current || !SITE_CONFIG.googleAdsFormConversion) return;

    const fireConversion = () => {
      if (firedRef.current || typeof window.gtag !== "function") return false;
      firedRef.current = true;
      try {
        const stored = sessionStorage.getItem("hr_ec_user_data");
        if (stored) {
          const parsed = JSON.parse(stored);
          window.gtag("set", "user_data", parsed);
          sessionStorage.removeItem("hr_ec_user_data");
        }
      } catch {}
      window.gtag("event", "conversion", {
        send_to: SITE_CONFIG.googleAdsFormConversion,
      });
      return true;
    };

    if (fireConversion()) return;

    const intervalId = setInterval(() => {
      if (fireConversion()) {
        clearInterval(intervalId);
      }
    }, 150);

    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
    }, 5000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
