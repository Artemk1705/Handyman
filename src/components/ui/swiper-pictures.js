"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const images = [
  {
    src: "/images/content-blocks/interior-painting-luxury-great-room-sarasota.webp",
    alt: "Two-story luxury great room interior painting before and after in Lakewood Ranch",
  },
  {
    src: "/images/content-blocks/kitchen-cabinet-painting-white-sarasota-tampa.webp",
    alt: "Honey-oak to crisp white kitchen cabinet painting before and after in Sarasota",
  },
  {
    src: "/images/content-blocks/flooring-full-room-lvp-replacement-sarasota.webp",
    alt: "Full-room light-oak LVP flooring installation before and after in Sarasota",
  },
  {
    src: "/images/content-blocks/bathroom-floor-tile-remodel-sarasota-tampa.webp",
    alt: "Bathroom and laundry porcelain plank floor tile remodel before and after",
  },
  {
    src: "/images/content-blocks/wall-moulding-wainscoting-trim-installation-sarasota.webp",
    alt: "Custom decorative wall moulding and baseboard installation before and after",
  },
  {
    src: "/images/content-blocks/cabinets-painting-cabinets-installation.webp",
    alt: "Sage-green kitchen cabinet refinishing before and after in Sarasota",
  },
  {
    src: "/images/content-blocks/interior-painting-lakefront-home-sarasota.webp",
    alt: "Waterfront kitchen and bay-window room interior painting before and after",
  },
  {
    src: "/images/content-blocks/painting-trim-flooring-baseboards.webp",
    alt: "Vaulted living room and foyer interior painting before and after",
  },
  {
    src: "/images/content-blocks/tiling-floors-tile-flooring-laminate-hardwood.webp",
    alt: "Large-format glossy marble porcelain floor tile installation before and after",
  },
  {
    src: "/images/content-blocks/porch-deck-carpentry-railing-rebuild-sarasota.webp",
    alt: "Covered porch, custom railing and composite deck rebuild before and after",
  },
  {
    src: "/images/content-blocks/cabinets-painting-cabinets-restauration-sarasota-tampa.webp",
    alt: "Cream painted kitchen cabinets and coffee bar restoration before and after",
  },
  {
    src: "/images/content-blocks/flooring-tiling-sarasota-tampa-hardwood-demolation-laminate.webp",
    alt: "Damaged wood floor replaced with waterproof white-oak LVP before and after",
  },
];

export function WorksSlider() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
            Real Local Projects
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase company-blue-text">
            Before &amp; After Gallery
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          loop
          speed={600}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="works-swiper !pb-12"
        >
          {images.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-md border border-neutral-200 bg-neutral-100">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
