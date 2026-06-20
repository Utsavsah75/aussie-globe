import React from "react";
import scholarshipsData from "@/data/scholarships.json";
import { FAQ } from "components";
import Hero from "components/sections/Hero";

export async function generateStaticParams() {
  return Object.keys(scholarshipsData).map((key) => ({
    type: `scholarships-in-${slugify(key)}`,
  }));
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

const TableSection = ({ section }) => (
  <div className="space-y-6">
    {section.title && (
      <h2 className="text-2xl md:text-3xl font-bold text-blue-900">{section.title}</h2>
    )}
    <div className="overflow-x-auto mt-4">
      <table className="w-full table-auto border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            {section.columns.map((col, cIdx) => (
              <th key={cIdx} className="px-4 py-2 text-left font-medium text-gray-800">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row, rIdx) => (
            <tr key={rIdx} className="border-b last:border-b-0">
              {section.columns.map((col, cIdx) => (
                <td
                  key={cIdx}
                  className="px-4 py-2 text-gray-700"
                  dangerouslySetInnerHTML={{ __html: row[col] || "" }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default function ScholarshipPage({ params }) {
  const { type } = params;
  const key = type.replace(/^scholarships-in-/, "");
  const pageData = scholarshipsData[key];

  if (!pageData) return <div className="text-center py-20">Information not found.</div>;

  const sections = pageData.sections || [];

  return (
    <div className="">
      <Hero
        breadcrumb={pageData.hero?.breadcrumb}
        heading={pageData.hero?.heading}
        colorText={pageData.hero?.colorText}
        description={pageData.hero?.description}
        statusItems={[]}
        showContactToggle
        redCTA={{ show: true, text: "Start My Application", href: "/contact#location" }}
        outlineCTA={{ show: true, text: "Book Consultation", href: "/contact" }}
        showForm={false}
        classname="items-center"
        image={pageData.hero?.image || ""}
      />

      <div className="container mx-auto space-y-12">
        {sections.map((section, idx) => {
          if (section.type === "table") return <TableSection key={idx} section={section} />;

          const contentArray = Array.isArray(section.content)
            ? section.content
            : section.content
            ? [section.content]
            : [];

          return (
            <div key={idx} className=" py-section space-y-3">
              {section.title && (
                <h2 className="text-2xl md:text-3xl font-bold text-blue-900">{section.title}</h2>
              )}
              {contentArray.map((para, i) => (
                <p key={i} className="text-gray-700 leading-relaxed">{para}</p>
              ))}
            </div>
          );
        })}
      </div>

      <FAQ />
    </div>
  );
}
