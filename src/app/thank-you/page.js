import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { ThankYouConversion } from "@/components/ui/thank-you-conversion";

export const metadata = {
  title: "Thank You",
  description: "We received your free estimate request.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="w-screen min-h-[65vh] flex items-center justify-center bg-neutral-100 px-4 py-16">
      <ThankYouConversion />
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl border border-neutral-200 p-8 sm:p-10 text-center company-blue-text">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full company-yellow-bg flex items-center justify-center text-3xl font-bold">
          ✓
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold uppercase mb-3">
          Thank You! Request Received
        </h1>
        <p className="text-neutral-600 mb-6 leading-relaxed">
          We received your free estimate request and will contact you shortly.
          If your repair is urgent, please call us directly:
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={SITE_CONFIG.phoneHref}
            className="px-6 py-3 rounded-xl company-blue-bg text-white font-bold uppercase text-sm"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl border border-[#112e4d] company-blue-text font-bold uppercase text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
