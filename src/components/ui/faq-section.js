export function FaqSection({
  items = [],
  title = "Frequently Asked Questions",
  subtitle = "Answers to common questions about our remodeling and handyman services from Tampa Bay to Sarasota & Venice.",
}) {
  if (!items.length) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-screen bg-neutral-100 py-14 px-4 company-blue-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block company-yellow-bg company-blue-text text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase mb-2">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-bold text-sm sm:text-base text-[#112e4d] hover:bg-neutral-50 transition">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="text-[#f4a245] text-xl font-black leading-none transition-transform duration-200 group-open:rotate-45 shrink-0"
                >
                  +
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 text-sm sm:text-base text-neutral-700 leading-relaxed border-t border-neutral-100">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
