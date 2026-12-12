import Link from "next/link";
import { footerAreas } from "@/data/cities/city-service";

export function RightFootbar() {
  return (
    <div className="xl:w-100 w-screen items-center xl:items-top flex justify-evenly flex-col ">
      <div className="city_block">
        <Link href="/areas">
          <h3 className="city_title my-4">Areas</h3>
        </Link>
        <div className="city_content">
          {footerAreas.map((city, index) => (
            <span key={city.slug}>
              <Link href={city.slug === "anna-maria" ? "/areas/anna-maria" : "/areas"}>
                <span className="footer_city leading-7">{city.name}</span>
              </Link>
              {index < footerAreas.length - 1 ? " | " : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
