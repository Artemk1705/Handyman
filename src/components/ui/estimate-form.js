"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  SITE_CONFIG,
  SERVICE_OPTIONS,
  SERVICE_AREA_CITIES,
} from "@/config/site";

const TIME_WINDOW_OPTIONS = [
  "Flexible / Anytime",
  "Morning (8:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Late Afternoon (4:00 PM – 7:00 PM)",
];

function resolveDefaultService(defaultService) {
  if (!defaultService) return "";
  const lower = defaultService.toLowerCase();
  const match = SERVICE_OPTIONS.find((opt) =>
    opt.toLowerCase().includes(lower.split(" ")[0])
  );
  return match || defaultService;
}

function buildEnhancedConversionUserData(formData) {
  const userData = {};
  const email = formData.email?.trim().toLowerCase();
  if (email) userData.email = email;

  const digits = (formData.phone || "").replace(/\D/g, "");
  if (digits.length === 10) {
    userData.phone_number = `+1${digits}`;
  } else if (digits.length === 11 && digits.startsWith("1")) {
    userData.phone_number = `+${digits}`;
  } else if (digits.length >= 7) {
    userData.phone_number = `+${digits}`;
  }

  const nameParts = (formData.name || "").trim().split(/\s+/).filter(Boolean);
  const address = { region: "FL", country: "US" };
  if (nameParts[0]) address.first_name = nameParts[0];
  if (nameParts.length > 1) address.last_name = nameParts.slice(1).join(" ");
  if (formData.city?.trim()) address.city = formData.city.trim();
  userData.address = address;

  return userData;
}

export function EstimateForm({
  defaultService = "",
  defaultCity = "",
  title = "Get Your Free Estimate",
}) {
  const router = useRouter();
  const resolvedService = resolveDefaultService(defaultService);
  const serviceList =
    resolvedService && !SERVICE_OPTIONS.includes(resolvedService)
      ? [resolvedService, ...SERVICE_OPTIONS]
      : SERVICE_OPTIONS;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: defaultCity,
    service: resolvedService || SERVICE_OPTIONS[0],
    preferredDate: "",
    preferredTime: TIME_WINDOW_OPTIONS[0],
    details: "",
    website: "",
  });

  const [minDate, setMinDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneConversion = () => {
    window.gtag?.("event", "conversion", {
      send_to: SITE_CONFIG.googleAdsCallConversion,
    });
    window.oaiq?.(
      "measure",
      "custom",
      { type: "custom" },
      { custom_event_name: "phone" }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (phoneDigits.length < 7) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.city.trim()) {
      setErrorMessage("Please enter your city or area.");
      return;
    }
    if (!formData.service.trim()) {
      setErrorMessage("Please select the service you need.");
      return;
    }
    if (!formData.preferredDate.trim()) {
      setErrorMessage("Please choose a preferred estimate date.");
      return;
    }
    if (!formData.preferredTime.trim()) {
      setErrorMessage("Please choose a preferred time window.");
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = SITE_CONFIG.estimateLambdaUrl || "/api/estimate";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error ||
            "Could not send your request right now. Please call us directly."
        );
      }

      const enhancedUserData = buildEnhancedConversionUserData(formData);
      window.gtag?.("set", "user_data", enhancedUserData);
      try {
        sessionStorage.setItem(
          "hr_ec_user_data",
          JSON.stringify(enhancedUserData)
        );
      } catch {}

      window.gtag?.("event", "generate_lead", {
        event_category: "estimate_form",
        event_label: formData.service || "general",
      });

      window.oaiq?.("measure", "lead_created", {
        type: "customer_action",
      });

      router.push("/thank-you");
    } catch (err) {
      setErrorMessage(
        err?.message ||
          "Could not send your request right now. Please call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="estimate-form"
      className="w-screen bg-neutral-100 py-14 pb-20 sm:pb-14 px-4 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-neutral-200 p-5 sm:p-10 company-blue-text overflow-hidden">
        <div className="text-center mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Tampa Bay, Sarasota &amp; Venice Areas
            </span>
            <span className="inline-block bg-[#112e4d] text-[#f4a245] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              15% Off Labor · Book by Dec 31
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase mb-2">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            Tell us what you need done and we&apos;ll reach out fast with a
            free estimate. Prefer to talk or send photos?{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={handlePhoneConversion}
              className="font-bold underline company-blue-text"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>{" "}
            or{" "}
            <a
              href={SITE_CONFIG.smsHref}
              onClick={handlePhoneConversion}
              className="font-bold underline company-blue-text"
            >
              Text Us a Photo
            </a>
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot anti-spam field */}
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label
                htmlFor="est-name"
                className="block text-sm font-semibold mb-1"
              >
                Your Name *
              </label>
              <input
                id="est-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="est-phone"
                className="block text-sm font-semibold mb-1"
              >
                Phone Number *
              </label>
              <input
                id="est-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="(941) 555-0199"
                className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="est-email"
                className="block text-sm font-semibold mb-1"
              >
                Email *
              </label>
              <input
                id="est-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="est-city"
                className="block text-sm font-semibold mb-1"
              >
                City / Area *
              </label>
              <input
                id="est-city"
                name="city"
                type="text"
                required
                list="sarasota-areas-list"
                value={formData.city}
                onChange={handleChange}
                placeholder="Tampa, St. Pete, Sarasota, Venice..."
                className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              />
              <datalist id="sarasota-areas-list">
                {SERVICE_AREA_CITIES.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="est-service"
              className="block text-sm font-semibold mb-1"
            >
              Service Needed *
            </label>
            <select
              id="est-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
            >
              {serviceList.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0">
              <label
                htmlFor="est-date"
                className="block text-sm font-semibold mb-1"
              >
                Preferred Estimate Date *
              </label>
              <input
                id="est-date"
                name="preferredDate"
                type="date"
                required
                min={minDate}
                value={formData.preferredDate}
                onChange={handleChange}
                style={{ WebkitAppearance: "none" }}
                className="block w-full min-w-0 max-w-full box-border appearance-none h-11 px-4 rounded-lg border border-neutral-300 bg-white text-left focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="est-time"
                className="block text-sm font-semibold mb-1"
              >
                Preferred Time Window *
              </label>
              <select
                id="est-time"
                name="preferredTime"
                required
                value={formData.preferredTime}
                onChange={handleChange}
                className="w-full min-w-0 max-w-full box-border h-11 px-4 rounded-lg border border-neutral-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
              >
                {TIME_WINDOW_OPTIONS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="est-details"
              className="block text-sm font-semibold mb-1"
            >
              Project Details (optional)
            </label>
            <textarea
              id="est-details"
              name="details"
              rows={3}
              value={formData.details}
              onChange={handleChange}
              placeholder="Briefly describe what needs repair, painting, flooring, or installation..."
              className="w-full p-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#112e4d]"
            />
          </div>

          {errorMessage ? (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {errorMessage}{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={handlePhoneConversion}
                className="font-bold underline"
              >
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl company-blue-bg text-white font-bold uppercase tracking-wide text-base hover:opacity-95 disabled:opacity-60 transition cursor-pointer"
          >
            {isSubmitting ? "Sending Request..." : "Request Free Estimate"}
          </button>

          <p className="text-xs text-center text-neutral-500">
            No obligation. Same-day callbacks during business hours.
          </p>
        </form>
      </div>
    </section>
  );
}
