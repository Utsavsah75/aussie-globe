"use client";
import { useState, useRef, useEffect, useCallback } from "react";

export default function FAQToggle({ faqData }) {
  const [openIndex, setOpenIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleFAQ = useCallback(
    (index) => setOpenIndex((prev) => (prev === index ? null : index)),
    []
  );

  useEffect(() => {
    contentRefs.current.forEach((ref, i) => {
      if (!ref) return;
      if (openIndex === i) {
        ref.style.maxHeight = ref.scrollHeight + "px";
        ref.style.paddingTop = "0.5rem";
        ref.style.paddingBottom = "0.5rem";
      } else {
        ref.style.maxHeight = "0px";
        ref.style.paddingTop = "0";
        ref.style.paddingBottom = "0";
      }
    });
  }, [openIndex, faqData]);

  return (
    <div className="space-y-4 p-section">
      {faqData.map((faq, index) => (
        <div
          key={index}
          className="border rounded-xl transition-all duration-300 overflow-hidden"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex justify-between items-center text-left px-4 py-4 font-medium text-gray-800 focus:outline-none focus:ring-0"
            aria-expanded={openIndex === index}
          >
            <span>{faq.question}</span>
            <span
              className={`text-xl font-bold transition-transform duration-300 ${
                openIndex === index ? "rotate-0" : "rotate-0"
              }`}
            >
              {openIndex === index ? "–" : "+"}
            </span>
          </button>
          <div
            ref={(el) => (contentRefs.current[index] = el)}
            className="px-4  overflow-hidden transition-all duration-300"
            style={{ maxHeight: "0px", paddingTop: 0, paddingBottom: 0 }}
          >
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
}
