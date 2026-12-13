"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";

export function Contactmain() {
  return (
    <div className="contact_page  bg-white">
      <div className="flex justify-center text-white py-20">
        <div className="company-blue-bg w-[90vw] xl:w-1/2 px-10 py-25 rounded-2xl box-shadow">
          <h2>Contact Information</h2>
          <div className="flex flex-col py-5 leading-8">
            <h4>Address</h4>
            <p>{SITE_CONFIG.location}</p>
          </div>
          <div className="flex flex-col py-5 leading-8">
            <h4>Phone</h4>
            <p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="underline font-bold"
                onClick={() => {
                  window.gtag?.("event", "conversion", {
                    send_to: SITE_CONFIG.googleAdsCallConversion,
                  });
                  window.oaiq?.(
                    "measure",
                    "custom",
                    { type: "custom" },
                    { custom_event_name: "phone" }
                  );
                }}
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="flex flex-col py-5 leading-8">
            <h4>Working Hours</h4>
            <p>Regular business hours Monday - Saturday: 8:00AM-8:00PM</p>
            <p>Emergency service - 24/7/365 </p>
          </div>
          <div className="flex flex-col py-5 leading-8">
            <h4>Feedback</h4>
            <p>
              Dear customers, your feedback is important to us! If you have any
              questions, comments, or inquiries, please fill out the estimate
              form above or reach out to us using the contact details provided.
            </p>
          </div>
          <div className="py-5">
            Thank you for your interest in {SITE_CONFIG.brandName}
          </div>
          <div className=" company-blue-bg flex flex-col items-center shadow-xl rounded-2xl p-7 ml-2 mt-2 box-shadow">
            <h2 className="social_title mx-4">Our social networks</h2>
            <div className="flex justify-evenly py-4">
              <a
                href="https://www.linkedin.com/company/hritsev-bright-fix/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <Image
                  className="footer_icon"
                  src="/images/LogoFooter/link-logo.webp"
                  alt="LinkedIn"
                  loading="lazy"
                  width={700}
                  height={500}
                />
              </a>

              <a
                href="https://www.instagram.com/hritsevremodel"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
              >
                <Image
                  className="footer_icon"
                  src="/images/LogoFooter/insta-logo.webp"
                  alt="Instagram"
                  loading="lazy"
                  width={700}
                  height={500}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
