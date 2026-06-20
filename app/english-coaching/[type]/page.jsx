import React from "react";
import data from "@/data/englishCourses.json";
import { TextSection, FAQ } from "components";
import Hero from "components/sections/Hero";
import { notFound } from "next/navigation";
import * as Icons from "@heroicons/react/24/solid";

export async function generateStaticParams() {
  return Object.keys(data).map((type) => ({ type }));
}

const CardSection = React.memo(({ section }) => (
  <div className="space-y-6">
    <h2 className="text-2xl md:text-3xl font-bold text-blue-900 text-center mb-4">{section.title}</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {section.typeCards.map((card, cIdx) => {
        const IconComponent = card.icon ? Icons[card.icon] : null;
        return (
          <div
            key={cIdx}
            className="p-5 bg-white border rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-3 mb-3">
              {IconComponent && <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-blue" />}
              <h3 className="text-lg font-semibold text-blue">{card.subtitle}</h3>
            </div>
            <p className="text-gray-700 text-sm">{card.content}</p>
          </div>
        );
      })}
    </div>
  </div>
));

export default function ExamPage({ params }) {
  const { type } = params;
  const exam = data[type];

  if (!exam) return notFound();

  const sections = exam.sections || [];

  return (
    <div className="">
      <Hero
        breadcrumb={exam.hero?.breadcrumb}
        heading={exam.hero?.heading}
        colorText={exam.hero?.colorText}
        description={exam.hero?.description}
        statusItems={[]}
        showContactToggle
        redCTA={{ show: true, text: "Start My Application", href: "/contact#location" }}
        outlineCTA={{ show: true, text: "Book Consultation", href: "/contact" }}
        showForm={false}
        classname="items-center"
        image={exam.hero?.image || "/images/blog3.svg"}
      />

      <div className="container mx-auto">
        {sections.map((section, idx) => {
          if (section.typeCards) return <CardSection key={idx} section={section} />;

          return (
            <TextSection
              key={idx}
              heading={section.title}
              paragraphs={section.content}
              stacked
            />
          );
        })}
      </div>

      <FAQ />
    </div>
  );
}
