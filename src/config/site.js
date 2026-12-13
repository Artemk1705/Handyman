export const SITE_CONFIG = {
  brandName: "Hritsev Remodel",
  legalName: "Hritsev Remodel LLC",
  location: "Sarasota, FL 34243",
  // Replace with your new local (941) number in one place when ready:
  phoneDisplay: "(562) 643-6373",
  phoneHref: "tel:+15626436373",
  googleAdsId: "AW-18199502292",
  googleAdsCallConversion: "AW-18199502292/kiCoCP60vrscENS7meZD",
  googleAdsFormConversion:
    process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_CONVERSION ||
    "AW-18199502292/TVBWCKWDj8sdENS7meZD",
  estimateLambdaUrl: process.env.NEXT_PUBLIC_ESTIMATE_LAMBDA_URL || "",
};

export const SERVICE_OPTIONS = [
  "Handyman & General Repairs",
  "Interior / Exterior Painting",
  "Drywall & Texture Repair",
  "Flooring & Tile Installation",
  "Cabinet Installation & Painting",
  "Doors, Trim & Baseboards",
  "Carpentry & Framing",
  "Closet Remodel",
  "Kitchen / Bathroom Update",
  "Other Home Improvement",
];

export const SERVICE_AREA_CITIES = [
  "Tampa",
  "St. Petersburg",
  "Clearwater",
  "Brandon",
  "Riverview",
  "Apollo Beach",
  "Sarasota",
  "Bradenton",
  "Lakewood Ranch",
  "Venice",
  "Osprey",
  "Nokomis",
  "Siesta Key",
  "Longboat Key",
  "Anna Maria",
  "Palmetto",
  "North Port",
  "Ellenton",
];
