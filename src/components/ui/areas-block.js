import Link from "next/link";
import { footerAreas } from "@/data/cities/city-service";

export function AreasService() {
  return (
    <div className="bg-gradient py-25">
      <div className="text-white text-center mb-10">
        <div className="font-bold uppercase pb-5">service areas</div>
        <h2 className="title-text-block pb-7">Proudly serving</h2>
      </div>

      <div className="flex flex-col justify-center items-center">
        <h2 className="text-yellow-400 uppercase text-2xl">Florida</h2>

        <div className="cities_content text-center">
          {footerAreas.map((area) => (
            <Link href={`/areas/${area.slug}`} key={area.slug}>
              {area.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
