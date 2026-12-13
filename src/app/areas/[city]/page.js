import { notFound } from "next/navigation";
import { SectionList } from "@/components/servicesPagesContent/list-section";
import { CityHeroSection } from "@/components/areasPageContent/city-hero-section";
import { ConclusionSection } from "@/components/ui/conclusion-section";
import { ReviewBlock } from "@/components/ui/rewies";
import { AreasService } from "@/components/ui/areas-block";
import { PreviewSection } from "@/components/ui/preview";
import { MainServices } from "@/components/ui/main-services";
import { CITY_IMAGES } from "@/constants/service-cards-pictures";
import { previewServices } from "@/data/preview-section/preview";
import { CITIES_PAGES } from "@/constants/city-pages";
import { EstimateForm } from "@/components/ui/estimate-form";

export async function generateStaticParams() {
  return Object.keys(CITIES_PAGES)
    .filter((key) => key !== "areas")
    .map((city) => ({ city }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const cityContent = CITIES_PAGES[city];
  if (!cityContent) return {};

  const cityName = cityContent.title;
  const description = `Trusted home remodeling, renovation, and handyman services in ${cityName}, FL. Painting, drywall, flooring, kitchen & bath remodels, cabinets & carpentry. Free estimates: (941) 312-1090.`;

  return {
    title: `Remodeling & Handyman Services in ${cityName}, FL`,
    description,
    alternates: {
      canonical: `/areas/${city}`,
    },
    openGraph: {
      title: `Remodeling & Handyman Services in ${cityName}, FL | Hritsev Remodel`,
      description,
      url: `/areas/${city}`,
    },
  };
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const cityContent = CITIES_PAGES[city];

  if (!cityContent) return notFound();

  const { title, sections, conclusion } = cityContent;
  const backgroundImage =
    CITY_IMAGES[city] ||
    "/images/hero-sections/general-sarasota-renovation-tampa.webp";

  const section1 = sections?.slice(0, 1);
  const section2 = sections?.slice(1, 2);
  const section3 = sections?.slice(2);

  return (
    <div className="city-page">
      <CityHeroSection title={title} backgroundImage={backgroundImage} />
      <EstimateForm defaultCity={title} />
      <PreviewSection
        title={previewServices[city]?.title || previewServices["areas"]?.title}
        text={previewServices[city]?.text || previewServices["areas"]?.text}
      />
      <MainServices />
      <SectionList sections={section1} />
      <ReviewBlock />
      <SectionList sections={section2} />
      <AreasService />
      <SectionList sections={section3} />
      <ConclusionSection text={conclusion} />
    </div>
  );
}
