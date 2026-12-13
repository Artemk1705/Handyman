import { HERO_IMAGES } from "@/constants/blocks-picturtes";
import { HeroSection } from "@/components/servicesPagesContent/hero-section";
import { SectionList } from "@/components/servicesPagesContent/list-section";
import { ReviewBlock } from "@/components/ui/rewies";
import { EstimateForm } from "@/components/ui/estimate-form";
import { MainServices } from "@/components/ui/main-services";
import { ConclusionSection } from "@/components/ui/conclusion-section";

import { MAIN_SERVICE_PAGE } from "@/data/services/property-services";

export const metadata = {
  title: "Home Remodeling & Handyman Services in Tampa Bay, Sarasota & Venice, FL",
  description:
    "Explore our full remodeling and handyman services across Tampa, St. Petersburg, Clearwater, Bradenton, Sarasota & Venice: painting, drywall, flooring, kitchen & bath remodels, cabinets, doors & carpentry.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesMainPage() {
  const content = MAIN_SERVICE_PAGE;
  const backgroundImage =
    HERO_IMAGES["services"] ||
    "/images/hero-sections/general-sarasota-renovation-tampa.webp";

  const section1 = content.sections?.slice(0, 2);
  const section2 = content.sections?.slice(2, 4);
  const section3 = content.sections?.slice(4);

  return (
    <>
      <HeroSection title={content.title} backgroundImage={backgroundImage} />
      <MainServices />
      <SectionList sections={section1} />
      <div className="block_reviews py-16 bg-gray-50">
        <ReviewBlock />
      </div>
      <SectionList sections={section2} />
      <EstimateForm />
      <SectionList sections={section3} />
      <ConclusionSection text={content.conclusion} />
    </>
  );
}
