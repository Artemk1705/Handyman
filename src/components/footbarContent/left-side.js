import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";

export function LeftFootbar() {
  return (
    <div className="flex flex-col justify-between xl:w-100 w-screen">
      <div className="text-center company-blue-text leading-7 py-5">
        <h3 className="py-4">Company Information</h3>
        <div>
          <strong>{SITE_CONFIG.brandName}</strong>
          <br /> {SITE_CONFIG.location}
          <br /> Phone:{" "}
          <a
            className="font-bold underline"
            href={SITE_CONFIG.phoneHref}
            onClick={() => {
              window.gtag?.("event", "conversion", {
                send_to: SITE_CONFIG.googleAdsCallConversion,
              });
            }}
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="text-center company-blue-text py-4">
        <h3>Connect With Us</h3>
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
  );
}
