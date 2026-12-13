import { ContactButton } from "../ui/contact-button";

export function CityHeroSection({ title, backgroundImage }) {
  return (
    <div
      className="w-screen h-[75dvh] bg-cover bg-center relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/45 z-10" />
      <div className="absolute top-1/2 left-1/2 transform -translate-1/2 text-white flex flex-col items-center text-center cursor-default z-20 px-4 w-full max-w-4xl">
        <h1 className="font-header company-yellow text-6xl sm:text-3xl md:text-7xl lg:text-8xl xl:text-8xl uppercase text-shadow-lg mb-10">
          {title}
        </h1>
        <ContactButton
          type="estimate"
          variant="navblur"
          text="GET ESTIMATE"
          href="#estimate-form"
        />
      </div>
    </div>
  );
}
