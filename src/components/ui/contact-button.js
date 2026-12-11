"use client";

import { Button } from "@/components/ui/button";

export function ContactButton({
  type = "call",
  variant = "call",
  text,
  href = "#",
  className = "",
}) {
  const isCall = type === "call";
  const isBooking = href.includes("squareup.com/appointments");
  const isPhone = href.startsWith("tel:");

  const buttonText =
    text || (isCall ? "CALL US" : "GET SCHEDULE");

  const handleClick = () => {
    console.log("ContactButton clicked:", href);

    // ChatGPT Ads — Booking
    if (isBooking) {
      console.log("OpenAI Booking triggered");

      window.oaiq?.("measure", "lead_created", {
        type: "customer_action",
      });
    }

    // ChatGPT Ads — Phone
    if (isPhone) {
      window.oaiq?.(
        "measure",
        "custom",
        { type: "custom" },
        { custom_event_name: "phone" }
      );
    }

    // Google Ads
    window.gtag?.("event", "conversion", {
      send_to: "AW-18199502292/kiCoCP60vrscENS7meZD",
    });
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