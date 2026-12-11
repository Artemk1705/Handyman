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

  const buttonText = text || (isCall ? "CALL US" : "GET SCHEDULE");

  const handleClick = () => {
    // Google Ads
    window.gtag?.("event", "conversion", {
      send_to: "AW-18199502292/kiCoCP60vrscENS7meZD",
    });

    // ChatGPT Ads — Booking
    if (href.startsWith("https://app.squareup.com/appointments/")) {
      window.oaiq?.("measure", "lead_created", {
        type: "customer_action",
      });

      console.log("OpenAI Ads: Booking triggered");
    }

    // ChatGPT Ads — Phone call
    else if (href.startsWith("tel:")) {
      window.oaiq?.(
        "measure",
        "custom",
        { type: "custom" },
        { custom_event_name: "phone" }
      );

      console.log("OpenAI Ads: Phone triggered");
    }
  };

  return (
    <a href={href} className={className} onClick={handleClick}>
      <Button variant={variant}>{buttonText}</Button>
    </a>
  );
}