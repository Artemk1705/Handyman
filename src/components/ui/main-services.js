import Link from "next/link";
import Image from "next/image";

export function MainServices() {
  return (
    <div className="py-16 sm:py-24 w-full bg-neutral-200 text-neutral-900 px-4">
      <div className="flex flex-col justify-between items-center py-6 sm:py-10 company-blue-text">
        <div className="font-bold uppercase mb-4">our services</div>
        <h2 className="title-text-block mb-6 text-center">What We Do Best</h2>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 pt-4">
          <Link href="/services/flooring">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/timber-flooring-sarasota-tampa-venice-flooring-carpentry.png"
                alt="LVP, laminate, and hardwood flooring installation in Sarasota and Tampa"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Flooring Installation</h3>
                <p>
                  LVP, laminate, and hardwood flooring installed with level
                  subfloor prep, clean transitions, and crisp baseboards.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/tile-installation">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/sarasota-tampa-venice-tiling-flooring-bathroom-tiling.png"
                alt="Porcelain, ceramic, and shower tile installation in Sarasota and Tampa"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Tile Installation</h3>
                <p>
                  Porcelain floors, bathroom walk-in showers, and kitchen
                  backsplashes set flat with clean grout lines built to last.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/interior-painting">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/interior-painting-service-sarasota-home.png"
                alt="Interior house painting in Sarasota, Lakewood Ranch, and Tampa"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Interior Painting</h3>
                <p>
                  Smooth wall finishes, high ceilings, trim, and doors painted
                  with full floor protection and razor-sharp cut lines.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/exterior-painting">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/interior-painting-service-sarasota-home.png"
                alt="Exterior house stucco and trim painting in Florida"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Exterior Painting</h3>
                <p>
                  Pressure washing, stucco crack sealing, priming, and durable
                  UV-resistant exterior coats built for Florida weather.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/cabinets">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/kitchen-renovation-remodeling-cabinet-installation.png"
                alt="Kitchen cabinet installation and painting in Sarasota Florida"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">
                  Cabinets Installation &amp; Painting
                </h3>
                <p>
                  Upgrade your space with professional cabinet installation and
                  painting. We prep, paint, and finish with quality care for a
                  smooth, durable look.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/trim-moulding">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/trim-baseboards-tampa-sarasota-installation.png"
                alt="Baseboards, trim, and moulding installation in Sarasota and Tampa"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Baseboards, Trim &amp; Moulding</h3>
                <p>
                  Complete your interior with clean baseboards, crown moulding,
                  and decorative wall trim with tight mitered corners.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/kitchen-remodel">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/kitchen-design-remodeling-renovation-sarasota.png"
                alt="Kitchen remodeling in Sarasota and Tampa Bay"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Kitchen Remodel</h3>
                <p>
                  Create a modern kitchen with quality remodeling services. We
                  handle cabinets, layouts, finishes, and details built for
                  everyday living.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/bathroom-remodel">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/bathroom-renovation.png"
                alt="Bathroom remodeling in Sarasota and Tampa Bay"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Bathroom Remodel</h3>
                <p>
                  Refresh your bathroom with modern tile, vanities, trim, and
                  waterproof installation built for lasting comfort.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/drywall-work">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/sarasota-tampa-drywall-intallation-remodeling.png"
                alt="Drywall repair and texture matching in Sarasota and Tampa"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Drywall &amp; Texture</h3>
                <p>
                  Get smooth, durable walls and ceilings with expert drywall
                  patching, finishing, and knockdown texture matching.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/doors-installation">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/doors-installation-doorframe.png"
                alt="Interior and exterior door installation in Sarasota FL"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Doors Installation</h3>
                <p>
                  Upgrade your home with professional door installation,
                  accurate fitting, smooth operation, and crisp casing.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/carpentry">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/timber-flooring-sarasota-tampa-venice-flooring-carpentry.png"
                alt="Custom carpentry and framing in Sarasota and Tampa Bay"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Carpentry &amp; Decks</h3>
                <p>
                  Add style and function with custom carpentry, framing, porch
                  rebuilds, composite decks, and finish woodwork.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/closet-remodel">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/closet-remodel-renovation.png"
                alt="Custom closet remodeling in Sarasota FL"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Closets Remodel</h3>
                <p>
                  Maximize your storage space with custom shelving, hanging
                  sections, and organized built-in closet systems.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/texture-painting">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/interior-painting-service-sarasota-home.png"
                alt="Texture restoration and painting services in Sarasota FL"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">Texture &amp; Painting</h3>
                <p>
                  Complete wall and ceiling texture restoration paired with
                  durable interior and exterior paint finishes.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/services/general">
            <div className="group flex flex-col justify-evenly items-center transition duration-300 hover:scale-105">
              <Image
                className="service_icon_picture group-hover:animate-bounce"
                src="/images/services-logo/general-home-improvement-handyman-sarasota.png"
                alt="General home improvement and handyman services in Sarasota FL"
                loading="lazy"
                width={700}
                height={500}
              />
              <div className="w-full max-w-xs text-center company-blue-text">
                <h3 className="service_icon_title">
                  General Home Improvements
                </h3>
                <p>
                  Dependable home improvement upgrades, turnover repairs, and
                  detail-focused workmanship for every room.
                </p>
              </div>
            </div>
          </Link>
      </div>
    </div>
  );
}
