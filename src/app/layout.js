
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/app/globals.css";
import "@/assets/styles/index.css";
import "@/assets/styles/serv.css";
import "@/assets/styles/about.css";
import "@/assets/styles/contact.css";
import "@/assets/styles/equip.css";
import "@/assets/styles/footer.css";
import "@/assets/styles/maintanencePlan.css";
import "@/assets/styles/schedule.css";
import "@/assets/styles/serv.css";
import "@/assets/styles/buttons.css";
import "@/assets/styles/navbar.css";
import "@/assets/styles/areas.css";
import Script from "next/script";

import Navbar from "@/layout/navbar";
import Footer from "@/layout/footer";
import { PromoBanner } from "@/components/ui/promo-banner";
import { MobileStickyBar } from "@/components/ui/mobile-sticky-bar";

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://hrtisevremodel.com"),
  title: {
    default:
      "Hritsev Remodel | Home Remodeling & Handyman Services in Tampa Bay, Sarasota & Venice, FL",
    template: "%s | Hritsev Remodel",
  },
  description:
    "Trusted home remodeling, renovation, and handyman services from Tampa & St. Petersburg to Bradenton, Sarasota & Venice, FL. Painting, drywall, flooring, kitchen & bath remodels, cabinets & carpentry. Free estimates: (941) 312-1090.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hrtisevremodel.com",
    siteName: "Hritsev Remodel",
    title:
      "Hritsev Remodel | Home Remodeling & Handyman Services in Tampa Bay, Sarasota & Venice, FL",
    description:
      "Registered & insured local remodelers and handyman pros serving Tampa, St. Petersburg, Clearwater, Bradenton, Sarasota & Venice, FL. Request a free estimate today.",
    images: [
      {
        url: "/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp",
        width: 512,
        height: 512,
        alt: "Hritsev Remodel LLC",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Hritsev Remodel | Remodeling & Handyman Services",
    description:
      "Home remodeling, painting, drywall, flooring, kitchen & bath updates from Tampa Bay to Sarasota & Venice, FL.",
  },
  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Hritsev Remodel",
  alternateName: ["Hritsev Remodel LLC", "hrtisevremodel.com"],
  url: "https://hrtisevremodel.com/",
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Hritsev Remodel",
  legalName: "Hritsev Remodel LLC",
  url: "https://hrtisevremodel.com",
  logo: "https://hrtisevremodel.com/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp",
  telephone: "+1-941-312-1090",
  email: "artemhritsev@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sarasota",
    addressRegion: "FL",
    postalCode: "34243",
    addressCountry: "US",
  },
  areaServed: [
    "Tampa, FL",
    "St. Petersburg, FL",
    "Clearwater, FL",
    "Brandon, FL",
    "Riverview, FL",
    "Apollo Beach, FL",
    "Ruskin, FL",
    "Sun City Center, FL",
    "Bradenton, FL",
    "Lakewood Ranch, FL",
    "Palmetto, FL",
    "Ellenton, FL",
    "Anna Maria, FL",
    "Longboat Key, FL",
    "Sarasota, FL",
    "Siesta Key, FL",
    "Osprey, FL",
    "Nokomis, FL",
    "Venice, FL",
    "North Port, FL",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/hritsevremodel",
    "https://www.linkedin.com/company/hritsev-bright-fix/",
    "https://share.google/pZzH5CP5GkG48B9vH",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "18",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Remodeling and Handyman Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Handyman & General Home Repairs" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior & Exterior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drywall & Texture Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flooring & Tile Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen & Bathroom Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cabinet Installation & Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Doors, Trim, Baseboards & Finish Carpentry" } },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased pb-16 lg:pb-0`}
      >

        {/* OpenAI Ads Pixel */}
        <Script id="openai-pixel" strategy="beforeInteractive">
          {`
            (function(w,d,s,u){
              if(w.oaiq) return;
              var q = function(){
                q.q.push(arguments);
              };
              q.q = [];
              w.oaiq = q;
              var js = d.createElement(s);
              js.async = true;
              js.src = u;
              var f = d.getElementsByTagName(s)[0];
              f.parentNode.insertBefore(js,f);
            })(window,document,"script",
              "https://bzrcdn.openai.com/sdk/oaiq.min.js");

            oaiq("init", {
              pixelId: "G9Cb5depiedrBiZzB4n1Eq",
              debug: true
            });
          `}
        </Script>

        {/* Google Ads */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18199502292"
          strategy="afterInteractive"
        />

        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-18199502292', { allow_enhanced_conversions: true });
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_JSON_LD),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />

        <PromoBanner />
        <Navbar />
        {children}
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
