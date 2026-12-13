import { Aboutpage } from "@/components/aboutPageContent/aboutmain";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Hritsev Remodel LLC — licensed and insured remodeling, renovation, and handyman professionals serving Tampa Bay, Sarasota, and Venice, FL.",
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
