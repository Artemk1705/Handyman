"use client";

import { useEffect } from "react";
import { Contactmain } from "@/components/contactPageContent/contactmain";
import { EstimateForm } from "@/components/ui/estimate-form";

function Contact() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, []);
  return (
    <div className="contact">
      <EstimateForm title="Contact Us for a Free Estimate" />
      <Contactmain />
    </div>
  );
}

export default Contact;
