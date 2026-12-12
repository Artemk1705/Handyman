"use client";

import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

export function ContactButton({
  type = "call",
  variant = "call",
  text,
  href = "#estimate-form",
  className = "",
}) {
  const isCall = type === "call";
  const isBooking = href.includes("squareup.com/appointments");
  const isPhone = href.startsWith("tel:") || href.startsWith("sms:");

  const buttonText =
    text || (isCall ? "CALL US" : "GET ESTIMATE");

  const handleClick = () => {
    // Only fire booking lead event if explicitly linking to external booking
    if (isBooking) {
      window.oaiq?.("measure", "lead_created", {
        type: "customer_action",
      });
    }

    // Fire phone conversion ONLY for actual phone/SMS clicks
    if (isPhone) {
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
  };

  return (
    <a
      href={href}
      className={className}
      onClick={handleClick}
      target={isBooking ? "_blank" : undefined}
      rel={isBooking ? "noopener noreferrer" : undefined}
    >
      <Button variant={variant}>{buttonText}</Button>
    </a>
  );
}