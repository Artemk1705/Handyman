import { EstimateForm } from "@/components/ui/estimate-form";

export const metadata = {
  title: "Schedule a Free Estimate",
  description:
    "Pick a convenient date and time window for your free remodeling or handyman estimate across Tampa Bay, Sarasota, and Venice, FL.",
  alternates: {
    canonical: "/schedule",
  },
};

export default function SchedulePage() {
  return (
    <div>
      <EstimateForm title="Schedule Your Free Estimate" />
    </div>
  );
}
