import Image from "next/image";
import { Button } from "@/components/ui/button";

export function SectionList({ sections }) {
  return (
    <div className="w-full overflow-x-hidden">
      {sections.map((section, index) => {
        const isEven = index % 2 === 0;

        const styles = isEven
          ? "company-yellow-bg text-white"
          : "bg-white company-blue-text";

        return (
          <div
            key={index}
            className={`flex items-center justify-around gap-8 py-12 px-4 ${styles} ${
              isEven ? "flex-col xl:flex-row" : "flex-col xl:flex-row-reverse"
            }`}
          >
            <Image
              className="xl:w-2/6 w-full max-w-lg rounded-2xl shadow-lg object-cover"
              src={
                section.image ||
                "/images/content-blocks/remodel-renovation-flooring-laminate-painting-ceiling-baseboards-trim.webp"
              }
              alt={section.title || "Hritsev Remodel service"}
              loading="lazy"
              width={700}
              height={500}
            />
            <div className="xl:w-2/5 w-full max-w-xl flex flex-col justify-center">
              {section.title && (
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  {section.title}
                </h2>
              )}

              {section.text && (
                <p className="text-base sm:text-lg leading-relaxed pb-4">
                  {section.text}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
