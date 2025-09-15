import React from "react";
import { FaArrowDown } from "react-icons/fa";

const FAQ = () => {
  // Major questions clients ask
  const faqs = [
    {
      q: "Do you offer custom crochet designs?",
      a: "Yes! You can request personalized crochet pieces with your choice of colors, patterns, and sizes. We love creating one-of-a-kind handmade designs."
    },
    {
      q: "How long does it take to complete an order?",
      a: "Since each piece is handmade, production can take 5–10 days depending on size and complexity. We’ll share an estimated timeline before confirming your order."
    },
    {
      q: "What materials do you use for crochet products?",
      a: "We use high-quality yarns like cotton, wool, and blends that ensure durability, comfort, and a beautiful finish."
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, we ship worldwide! Delivery times vary depending on location, but we provide tracking for all orders."
    },
    {
      q: "How do I take care of crochet items?",
      a: "Most items can be gently hand-washed in cold water and laid flat to dry. We provide care instructions with each product."
    }
  ];

  return (
    <section id="faq"
      className="max-w-3xl mx-auto px-6 py-15"
      aria-labelledby="faq-heading"
    >
      {/* Heading for SEO */}
      <h2
        id="faq-heading"
        className="text-3xl md:text-4xl font-bold heading mb-10 text-center"
      >
        Frequently Asked Questions
      </h2>

      {/* Q&A List */}
      <dl className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b pb-4">
            <details className="group">
              <summary className="cursor-pointer text-lg font-medium text-gray-700 flex justify-between items-center focus:outline-none rounded">
                {faq.q}
                <span className="ml-2 text-[#2F4F4F] transition-transform group-open:rotate-180">
                  <FaArrowDown />
                </span>
              </summary>
              <dd className="mt-2 text-gray-600 leading-relaxed">
                {faq.a}
              </dd>
            </details>
          </div>
        ))}
      </dl>

      {/* FAQ Schema for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        })
      }} />
    </section>
  );
};

export default FAQ;
