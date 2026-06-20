import Hero from "components/sections/Hero";
import { FAQ } from "components";
import studyDataRaw from "data/studyAbroad.json";
import Image from "next/image";
import * as HeroIcons from "@heroicons/react/24/outline";

const studyData = studyDataRaw;

export async function generateStaticParams() {
  return Object.keys(studyData).map((key) => ({
    type: `study-in-${slugify(key)}`,
  }));
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

function getIcon(iconName) {
  if (!iconName) return null;
  return HeroIcons[iconName] || null;
}

export default function StudyAbroadPage({ params }) {
  const { type } = params;

  const key = Object.keys(studyData).find(
    (k) => slugify(k) === type.replace(/^study-in-/, "")
  );

  const pageData = studyData[key];

  if (!pageData) {
    return <div className="text-center py-20">Information not found.</div>;
  }

  const tocItems = pageData.sections.map((sec) => ({
    title: sec.title,
    id: slugify(sec.title),
  }));

  return (
    <div className="flex flex-col">
      <Hero
        breadcrumb={pageData.hero.breadcrumb}
        heading={pageData.hero.heading}
        colorText={pageData.hero.colorText}
        description={pageData.hero.description}
        statusItems={[]}
        showContactToggle
        redCTA={{
          show: true,
          text: "Start My Application",
          href: "/contact#location",
        }}
        outlineCTA={{ show: true, text: "Book Consultation", href: "/contact" }}
        showForm={false}
        classname="items-center"
        image=""
        heading1={undefined}
        heading2={undefined}
        featureList={undefined}
        searchBar={undefined}
        testimonial={undefined}
      />

      <section className="container mx-auto flex flex-col lg:flex-row py-section xl:py-section-md">
        {/* Desktop TOC */}
        <nav className="hidden lg:block lg:w-4/12 lg:pr-6">
          <div className="sticky top-32 p-4 bg-white rounded-xl shadow border border-gray-200">
            <h3 className="font-semibold text-lg mb-4 text-gray-900">
              On this page
            </h3>
            <ul className="flex flex-col space-y-2">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-gray-700 hover:text-blue-600 transition-all duration-200 flex items-center gap-2 pl-2"
                  >
                    <HeroIcons.ChevronRightIcon className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <div className="w-full xl:ps-section space-y-16">
          {pageData.sections.map((section, idx) => {
            const secId = slugify(section.title);

            // Sections with card-style layout (adjusted)
            if (
              section.title === "Post-study Work Opportunities" ||
              section.title === "Australia Study Visa" ||
              section.title === "Popular Courses"
            ) {
              return (
                <section
                  id={secId}
                  key={idx}
                  className="space-y-6 text-justify"
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-blue">
                    {section.title}
                  </h2>

                  {section.content?.map((para, pIdx) => (
                    <p key={pIdx} className="text-gray-700 leading-relaxed">
                      {para}
                    </p>
                  ))}

                  {section.subsections?.map((sub, sIdx) => (
                    <ul key={sIdx} className="space-y-2 text-gray-700">
                      {sub.content.map((item, iIdx) => (
                        <li key={iIdx} className="relative pl-6">
                          <HeroIcons.ChevronRightIcon className="w-4 h-4 text-blue-500 absolute left-0 top-1/2 -translate-y-1/2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </section>
              );
            }

            if (
              ["Benefits of Studying", "Scholarships & Financial Aid"].some(
                (keyword) => section.title.includes(keyword)
              )
            ) {
              return (
                <section
                  id={secId}
                  key={idx}
                  className="space-y-6 text-justify"
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-blue">
                    {section.title}
                  </h2>
                  {section.subsections?.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="space-y-4 text-gray-700 leading-relaxed"
                    >
                      {sub.content.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  ))}
                </section>
              );
            }

            // Grid sections (adjusted)
            if (
              section.title === "Top Universities" ||
              section.title === "Requirements to Study"
            ) {
              return (
                <section id={secId} key={idx}>
                  <h2 className="text-3xl md:text-4xl font-bold text-blue mb-6">
                    {section.title}
                  </h2>

                  {section.content?.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-gray-700 leading-relaxed mb-4"
                    >
                      {para}
                    </p>
                  ))}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {section.subsections?.map((sub, sIdx) => {
                      const Icon =
                        getIcon(sub.icon) || HeroIcons.AcademicCapIcon;

                      return (
                        <div
                          key={sIdx}
                          className="p-4 bg-gray-50 border-l-4 border-blue-500 rounded-lg shadow-sm hover:shadow-md transition flex flex-col"
                        >
                          {sub.subtitle && (
                            <h3 className="text-lg text-center font-semibold mb-2 text-gray-900">
                              {sub.subtitle}
                            </h3>
                          )}

                          <ul className="space-y-2">
                            {sub.content.map((c, ci) => (
                              <li key={ci} className="flex items-start gap-2">
                                <HeroIcons.ChevronRightIcon className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700 leading-relaxed">
                                  {c}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>

                  {section.image && (
                    <div className="mt-8 w-full relative h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
                      <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover object-top rounded-lg"
                      />
                    </div>
                  )}
                </section>
              );
            }

            // Table sections
            if (
              section.title === "Key Facts" ||
              section.title === "Cost of Studying" ||
              section.title === "Intakes"
            ) {
              return (
                <section id={secId} key={idx}>
                  <h2 className="text-3xl md:text-4xl font-bold text-blue mb-6">
                    {section.title}
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full table-auto border border-gray-200 rounded-lg">
                      <tbody>
                        {section.subsections?.map((sub, sIdx) => (
                          <tr key={sIdx} className="border-b last:border-b-0">
                            <td className="px-4 py-3 font-medium text-gray-800 bg-gray-50">
                              {sub.subtitle}
                            </td>
                            <td className="px-4 py-3 text-gray-700">
                              {sub.content.join(", ")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            }

            // Default section
            return (
              <section id={secId} key={idx} className="space-y-8 text-justify">
                <h2 className="text-3xl md:text-4xl font-bold text-blue">
                  {section.title}
                </h2>

                {section.content && (
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    {section.content.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                )}

                {section.subsections && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {section.subsections.map((sub, sIdx) => {
                      const Icon =
                        getIcon(sub.icon) || HeroIcons.CheckCircleIcon;
                      return (
                        <div
                          key={sIdx}
                          className="flex flex-col p-5 bg-gray-50 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition"
                        >
                          <h3 className="flex items-center gap-2 text-xl font-semibold mb-3">
                            {sub.subtitle}
                          </h3>
                          <ul className="list-disc list-outside space-y-1 text-gray-700">
                            {sub.content.map((c, ci) => (
                              <li key={ci}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                )}

                {section.image && (
                  <div className="mt-8 w-full relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src={section.image}
                      alt={section.title}
                      fill
                      className="object-cover object-top rounded-2xl"
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </section>

      <FAQ />
    </div>
  );
}
