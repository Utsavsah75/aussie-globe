"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HomeIcon } from "@heroicons/react/24/outline";

export const LegalPage = ({ type }) => {
  const [legalData, setLegalData] = useState(null);

  useEffect(() => {
    import("data/legalContent.json").then((mod) => {
      setLegalData(mod[type]);
    });
  }, [type]);

  if (!legalData) return <p>Loading legal content...</p>;

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 space-y-6 md:mt-28">
      <nav
        className="mb-2 inline-flex items-center gap-2 text-sm bg-blue/10 rounded p-2 mt-4"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-blue-700 flex items-center">
          <HomeIcon className="h-4 w-4" />
        </Link>
        <span>{">"}</span>
        <span className="text-blue font-medium">{legalData.title}</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-blue-900 text-center">
        {legalData.title}
      </h1>

      <div className="space-y-6 text-gray-700 text-sm md:text-base">
        {legalData.sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h2 className="text-lg md:text-xl font-semibold text-blue-900">
              {section.heading}
            </h2>
            <p className="text-justify">{section.body}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-gray-500 font-semibold">
        Last Updated: {legalData.lastUpdated}
      </p>
    </div>
  );
};
