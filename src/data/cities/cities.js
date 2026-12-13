function buildCityContent(cityName, areaDetails, images) {
  return {
    title: cityName,
    sections: [
      {
        title: `Remodeling & Handyman Services in ${cityName}, FL`,
        text: `Hritsev Remodel provides reliable home remodeling, renovation, and handyman services for homeowners in ${cityName}. ${areaDetails}`,
        image: images[0],
      },
      {
        title: `Painting, Drywall, Flooring & Kitchen/Bath Updates in ${cityName}`,
        text: `Whether you need seamless drywall repair and texture matching, crisp interior or exterior painting, LVP or tile flooring installation, custom cabinets, doors, baseboards, or a kitchen and bathroom refresh, our local team handles every detail with clean workmanship.`,
        image: images[1],
      },
      {
        title: `Why ${cityName} Homeowners Choose Hritsev Remodel`,
        text: `We focus on clear communication, punctual scheduling, clean job sites, and durable finishes built for Florida homes. Request a fast, no-obligation estimate online or call (941) 312-1090 to discuss your project in ${cityName}.`,
        image: images[2],
      },
    ],
    conclusion: `Hritsev Remodel proudly serves ${cityName}, FL with professional remodeling, renovation, and handyman services designed to improve comfort, style, and long-term home value.`,
  };
}

export const AREAS_SERVICES_CONTENT = {
  title: "Our Service Zones",
  sections: [
    {
      heading: "Service Areas We Cover",
      bullets: [
        "Anna Maria",
        "Bradenton",
        "Clearwater",
        "Lakewood Ranch",
        "Longboat Key",
        "North Port",
        "Saint Petersburg",
        "Sarasota",
        "Tampa",
        "Venice",
      ],
    },
    {
      title: "All-in-One Remodeling and Renovation Services",
      text: "From drywall repairs and flooring installation to kitchen remodels, interior painting, and custom carpentry, we provide complete home improvement services designed to improve comfort, functionality, and appearance throughout your property.",
      image:
        "/images/content-blocks/remodel-renovation-flooring-laminate-painting-ceiling-baseboards-trim.webp",
    },
    {
      title: "Trusted for Quality Craftsmanship and Clean Results",
      text: "We have built a reputation for dependable service, honest communication, and professional workmanship. Every project is completed with attention to detail, clean finishing work, and long-lasting quality homeowners can trust.",
      image:
        "/images/content-blocks/cabinets-painting-cabinets-installation.webp",
    },
    {
      title: "Your Local Remodeling Team From Tampa Bay to Venice",
      text: "Hritsev Remodel proudly provides remodeling, renovation, and handyman services across Tampa, St. Petersburg, Clearwater, Bradenton, Lakewood Ranch, Sarasota, Venice, and surrounding Gulf Coast communities.",
      image:
        "/images/content-blocks/flooring-tiling-sarasota-tampa-hardwood-demolation-laminate.webp",
    },
  ],
  conclusion:
    "Hritsev Remodel proudly serves Tampa Bay, Sarasota, and Venice with professional remodeling and handyman services designed to improve comfort, style, and long-term home value.",
};

export const ANNA_MARIA_CONTENT = buildCityContent(
  "Anna Maria",
  "From coastal home maintenance and interior painting to drywall, trim, flooring, and cabinet updates, we help keep Anna Maria Island properties modern, clean, and well cared for.",
  [
    "/images/content-blocks/tiling-floors-tile-flooring-laminate-hardwood.webp",
    "/images/content-blocks/painting-interierpaintig-sarasota-tampa-exterier.webp",
    "/images/content-blocks/cabinets-painting-cabinets-installation.webp",
  ]
);

export const BRADENTON_CONTENT = buildCityContent(
  "Bradenton",
  "From general handyman repairs and interior painting to full flooring, drywall, and kitchen or bathroom updates, we help Bradenton homeowners upgrade their spaces on schedule.",
  [
    "/images/content-blocks/cabinets-painting-cabinets-restauration-sarasota-tampa.webp",
    "/images/content-blocks/drywall-renovation-painting-texture-sarasota-tampa.webp",
    "/images/content-blocks/laminate-flooring-painting-baseboards-trim.webp",
  ]
);

export const CLEARWATER_CONTENT = buildCityContent(
  "Clearwater",
  "We help Clearwater homeowners tackle everything from drywall patching and interior/exterior painting to tile flooring, door replacement, and room renovations.",
  [
    "/images/content-blocks/remodel-renovation-flooring-laminate-painting-ceiling-baseboards-trim.webp",
    "/images/content-blocks/painting-trim-flooring-baseboards.webp",
    "/images/content-blocks/flooring-tiling-sarasota-tampa-hardwood-demolation-laminate.webp",
  ]
);

export const LAKEWOOD_RANCH_CONTENT = buildCityContent(
  "Lakewood Ranch",
  "From custom trim, crown molding, and closet upgrades to cabinet painting, flooring installation, and kitchen or bathroom remodels, we deliver clean finishes for Lakewood Ranch homes.",
  [
    "/images/content-blocks/painting-trim-flooring-baseboards.webp",
    "/images/content-blocks/cabinets-remodel-drywall-texture-painting.webp",
    "/images/content-blocks/tiling-floors-tile-flooring-laminate-hardwood.webp",
  ]
);

export const LONGBOAT_KEY_CONTENT = buildCityContent(
  "Longboat Key",
  "We provide detail-oriented interior remodeling, painting, finish carpentry, flooring, and handyman care tailored to residences and condos across Longboat Key.",
  [
    "/images/content-blocks/cabinets-painting-cabinets-installation.webp",
    "/images/content-blocks/painting-interierpaintig-sarasota-tampa-exterier.webp",
    "/images/content-blocks/laminate-flooring-painting-baseboards-trim.webp",
  ]
);

export const NORTH_PORT_CONTENT = buildCityContent(
  "North Port",
  "From drywall and texture repairs to laminate/LVP flooring, interior painting, door installs, and general home improvements, we serve homeowners throughout North Port.",
  [
    "/images/content-blocks/drywall-renovation-painting-texture-sarasota-tampa.webp",
    "/images/content-blocks/flooring-tiling-sarasota-tampa-hardwood-demolation-laminate.webp",
    "/images/content-blocks/exterier-painting-renovation-remodel.webp",
  ]
);

export const SAINT_PETERSBURG_CONTENT = buildCityContent(
  "St. Petersburg",
  "From bungalow updates and finish carpentry to drywall repair, flooring installation, painting, and kitchen or bath renovations, our team serves neighborhoods across St. Petersburg.",
  [
    "/images/content-blocks/painting-interierpaintig-sarasota-tampa-exterier.webp",
    "/images/content-blocks/cabinets-remodel-drywall-texture-painting.webp",
    "/images/content-blocks/siding-painting-trim-hardboards-renovation-remodel.webp",
  ]
);

export const SARASOTA_CONTENT = buildCityContent(
  "Sarasota",
  "Based in Sarasota, we offer fast callbacks and dependable craftsmanship for handyman repairs, painting, drywall, flooring, cabinets, doors, trim, and kitchen or bathroom remodeling.",
  [
    "/images/content-blocks/remodel-renovation-flooring-laminate-painting-ceiling-baseboards-trim.webp",
    "/images/content-blocks/cabinets-painting-cabinets-restauration-sarasota-tampa.webp",
    "/images/content-blocks/tiling-floors-tile-flooring-laminate-hardwood.webp",
  ]
);

export const TAMPA_CONTENT = buildCityContent(
  "Tampa",
  "We serve Tampa homeowners with reliable home remodeling, interior and exterior painting, drywall repair, flooring installation, cabinetry, and finish carpentry.",
  [
    "/images/content-blocks/flooring-tiling-sarasota-tampa-hardwood-demolation-laminate.webp",
    "/images/content-blocks/drywall-renovation-painting-texture-sarasota-tampa.webp",
    "/images/content-blocks/painting-trim-flooring-baseboards.webp",
  ]
);

export const VENICE_CONTENT = buildCityContent(
  "Venice",
  "From baseboards, doors, and painting to flooring, drywall repair, and bathroom or kitchen updates, we provide clean, dependable remodeling services across Venice.",
  [
    "/images/content-blocks/laminate-flooring-painting-baseboards-trim.webp",
    "/images/content-blocks/exterier-painting-renovation-remodel.webp",
    "/images/content-blocks/cabinets-painting-cabinets-installation.webp",
  ]
);

export const CITIES_PAGES = {
  areas: AREAS_SERVICES_CONTENT,
  "anna-maria": ANNA_MARIA_CONTENT,
  bradenton: BRADENTON_CONTENT,
  clearwater: CLEARWATER_CONTENT,
  "lakewood-ranch": LAKEWOOD_RANCH_CONTENT,
  "longboat-key": LONGBOAT_KEY_CONTENT,
  "north-port": NORTH_PORT_CONTENT,
  "saint-petersburg": SAINT_PETERSBURG_CONTENT,
  sarasota: SARASOTA_CONTENT,
  tampa: TAMPA_CONTENT,
  venice: VENICE_CONTENT,
};
