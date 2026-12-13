import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Hritsev Remodel website and services.",
  alternates: {
    canonical: "/policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="w-screen bg-white company-blue-text">
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 uppercase">
          Privacy Policy
        </h1>

        <p className="mb-10 text-lg">Last Updated: 01/07/2026</p>

        <div className="space-y-10 leading-8 text-lg">
          <section>
            <p>
              Hritsev Remodel respects your privacy and is committed to
              protecting the personal information you provide through our
              website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              1. Information We Collect
            </h2>
            <p>
              We may collect your name, phone number, email address, property
              address, project details, IP address, browser type, device
              information, website usage data, pages visited, and referring
              websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information to respond to inquiries, provide
              estimates, schedule appointments, communicate about projects,
              improve our website, analyze traffic, measure Google Ads
              performance, and comply with legal obligations.
            </p>
            <p className="mt-4">
              We do not sell, rent, or trade your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              3. SMS Communications and Automated Messages
            </h2>
            <p>
              By providing your phone number, you consent to receive text
              messages from Hritsev Remodel regarding estimates, appointments,
              project updates, service-related communications, and customer
              support.
            </p>
            <p className="mt-4">
              Message frequency may vary. Message and data rates may apply. You
              may opt out at any time by replying STOP. For assistance, reply
              HELP or contact us directly. Consent to receive text messages is
              not a condition of purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <p>
              We take reasonable precautions to protect your information, but no
              internet transmission or electronic storage method can be
              guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
            <p>
              Our website may use third-party services such as Google Analytics
              and Google Ads. We are not responsible for the privacy practices
              or content of external websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              6. Children&apos;s Privacy
            </h2>
            <p>
              Our services are not directed to individuals under 13, and we do
              not knowingly collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">
              7. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy at any time. Changes will be
              posted on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Contact Information</h2>
            <p>{SITE_CONFIG.brandName}</p>
            <p>Phone: {SITE_CONFIG.phoneDisplay}</p>
            <p>Email: artemhritsev@gmail.com</p>
            <p>Sarasota, Florida</p>
          </section>
        </div>
      </section>
    </main>
  );
}
