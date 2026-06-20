import React from "react";
import * as HeroIcons from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

const comparisonData = [
  {
    icon: "AcademicCapIcon",
    title: "OSHC",
    description: "Overseas Student Health Cover for international students in Australia.",
    whoFor: "International Students",
    visaTypes: ["Student Visa (Subclass 500)"],
    coverage: [
      "Medical consultations",
      "Hospital treatments",
      "Prescription medications",
    ],
    requirements: "Valid student visa and enrollment in an Australian educational institution.",
  },
  {
    icon: "ShieldCheckIcon",
    title: "Other Insurance",
    description: "Comprehensive coverage for visitors and temporary residents.",
    whoFor: "Visitors & Temporary Residents",
    visaTypes: ["Visitor Visa (Subclass 600)", "Working Holiday Visa (Subclass 417)"],
    coverage: [
      "Medical consultations",
      "Emergency hospital services",
      "Limited prescription medications",
    ],
    requirements: "Valid visa and proof of residence in Australia.",
  },
];

export const ComparisonTable = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex flex-col lg:flex-row relative my-section">
      {comparisonData.map((item, idx) => {
        const IconComponent = HeroIcons[item.icon];

        return (
          <div key={idx} className="flex-1 px-4 lg:px-6">
            <div className="flex items-center gap-3 mb-3">
              {IconComponent && <IconComponent className="w-8 h-8 text-blue-500 bg-blue-100/50 rounded-full p-1" />}
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
            </div>

            <p className=" mb-3">{item.description}</p>

            <p className="font-bold text-gray-800">Who it's for</p>
            <p className="">{item.whoFor}</p>

            <p className="font-bold text-gray-800 mb-2 mt-4">Visa Types</p>
            <ul className="list-disc list-inside ">
              {item.visaTypes.map((visa, i) => (
                <li key={i}>{visa}</li>
              ))}
            </ul>

            <p className="font-bold text-gray-800 mb-2 mt-4">Coverage</p>
            <ul className="space-y-1">
              {item.coverage.map((point, i) => (
                <li key={i} className="flex items-center gap-2 ">
                  <CheckCircleIcon className="w-4 h-4 text-green" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="font-bold text-gray-800 mb-2 mt-4">Requirements</p>
            <p className="">{item.requirements}</p>
          </div>
        );
      })}

      {/* Vertical divider in the middle */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px bg-gray-200 transform -translate-x-1/2" />
    </div>
  );
};
