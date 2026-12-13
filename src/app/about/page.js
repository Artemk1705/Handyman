import { Aboutpage } from "@/components/aboutPageContent/aboutmain";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Hritsev Remodel LLC — a registered and insured Florida remodeling, renovation, and handyman company serving Tampa Bay, Sarasota, and Venice, FL.",
  alternates: {
    canonical: "/about",
  },
};

function About() {
  return (
    <div>
      <Aboutpage />
    </div>
  );
}

export default About;
