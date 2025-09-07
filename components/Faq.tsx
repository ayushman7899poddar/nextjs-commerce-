"use client";

import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  { question: "What is 3dlab Gifts?", answer: "3dlab Gifts is a platform offering unique, personalized gift items for all occasions." },
  { question: "Do you offer gift packaging with these trending products?", answer: "Yes, we provide premium gift packaging options for all our products." },
  { question: "Can I request other brands for customization?", answer: "Yes, we can customize products with select partner brands." },
  { question: "Are your products eco-friendly?", answer: "Our products are made with sustainable materials to minimize environmental impact." },
  { question: "How long does it take to deliver an order?", answer: "Delivery typically takes 5-7 business days across India." },
  { question: "Do you offer customization with top brands?", answer: "Yes, we collaborate with top brands for bespoke gift customization." },
  { question: "Do you ship across India?", answer: "Yes, we offer PAN India shipping for all our products." },
  { question: "Which occasions are your gifts suitable for?", answer: "Our gifts are perfect for birthdays, anniversaries, weddings, and more." },
  { question: "Can I request a custom design for any product?", answer: "Yes, we accept custom design requests for most products." },
  { question: "Are your customized gifts suitable for corporate or bulk orders?", answer: "Yes, we specialize in bulk and corporate gift orders with customization." },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-2xl font-semibold text-orange-700 mb-8">
          FAQs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-300 py-4 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <FaHeart className="text-gray-500 mt-1" />
                  <span className="text-sm md:text-base text-gray-800">
                    {faq.question}
                  </span>
                </div>
                <HiChevronDown
                  className={`w-5 h-5 text-gray-600 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              {openIndex === index && (
                <div className="mt-2 text-sm text-gray-600 pl-8">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;