'use client';

import React, { useState } from 'react';
import { SectionHeader } from 'components/sections/SectionHeader';

const faqData = [
  {
    question: 'What services do you offer?',
    answer: 'We help with university admissions, student visas, scholarships, accommodation, health insurance, internships, and migration guidance for multiple countries including Australia, USA, Canada, and more.',
  },
  {
    question: 'Do I need to pay upfront for guidance?',
    answer: 'No, our consultation is transparent. We provide a clear plan and pricing before you start, and you only pay for the services you choose.',
  },
  {
    question: 'Can you help me get a scholarship?',
    answer: 'Yes. We identify scholarships that match your profile and assist with the application to maximize your chances.',
  },
  {
    question: 'How long does the visa process take?',
    answer: 'Visa processing times vary by country and visa type. We provide a personalized timeline and track your application to ensure timely submission.',
  },
  {
    question: 'Do you provide accommodation support?',
    answer: 'Yes. We guide you through affordable and safe student housing options close to your university or college.',
  },
  {
    question: 'Will I get help with my documents?',
    answer: 'Absolutely. Our team reviews all your documents, checks for errors, and ensures they comply with immigration and university requirements.',
  },
  {
    question: 'Do you only help students?',
    answer: 'No. We assist skilled workers, families, and professionals with migration and study abroad opportunities.',
  },
  {
    question: 'How do I get in touch with your team?',
    answer: 'You can reach us via email, phone, or the contact form on our website. We respond promptly to all inquiries.',
  },
  {
    question: 'Which countries can you help me study or migrate to?',
    answer: 'Our expertise spans Australia, USA, Canada, UK, and other popular destinations for education and skilled migration.',
  },
];


export const FAQ = () => {
  // Initialize with 0 to have the first FAQ open by default
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" container mx-auto py-section xl:py-section-md">
      <SectionHeader heading="Frequently Asked Questions" />
      <div className="space-y-4 py-4">
        {faqData.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="border rounded-xl transition-all duration-300 overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left px-4 py-4 font-medium text-gray-800 focus:outline-none focus:ring-0"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="text-xl font-bold transition-transform duration-300">
                  {isOpen ? '–' : '+'}
                </span>
              </button>
              <div
                className={`px-4  transition-all duration-300 ${
                  isOpen ? 'max-h-40 py-2' : 'max-h-0 overflow-hidden py-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
