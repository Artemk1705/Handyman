import { Contactmain } from "@/components/contactPageContent/contactmain";
import { EstimateForm } from "@/components/ui/estimate-form";

export const metadata = {
  title: "Contact Us for a Free Estimate",
  description:
    "Contact Hritsev Remodel LLC for a free home remodeling or handyman estimate in Tampa, St. Petersburg, Bradenton, Sarasota & Venice, FL. Call (941) 312-1090.",
  alternates: {
    canonical: "/contact",
  },
};

function Contact() {
  return (
    <div className="contact">
      <EstimateForm title="Contact Us for a Free Estimate" />
      <Contactmain />
    </div>
  );
}

export default Contact;
