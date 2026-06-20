"use client";
import Link from "next/link";
import { HomeIcon } from "@heroicons/react/24/outline";
import { SectionHeader } from "components/sections/SectionHeader";
import { CustomCard } from "components";

export const LandingPage = ({
  data = {},
  title = "",
  subheading = "",
  breadcrumbLabel = "",
  baseHref = "",
  isFaqPage = false, // new prop to indicate FAQ usage
}) => {
  const items = Object.entries(data).map(([key, value]) => {
    // Build dynamic title for FAQ pages
    const cardTitle = isFaqPage
      ? `Study in ${key.charAt(0).toUpperCase() + key.slice(1)} FAQ's`
      : value.hero?.heading
      ? value.hero.colorText &&
        !value.hero.heading.includes(value.hero.colorText)
        ? `${value.hero.heading} ${value.hero.colorText}`.trim()
        : value.hero.heading
      : key;

    let cardDescription = "";

    if (value.sections && value.sections.length > 0) {
      const overview = value.sections.find((s) => s.title === "Overview");
      cardDescription = overview
        ? overview.content.join(" ")
        : value.sections[0]?.content?.join(" ") || "";
    } else if (value.hero?.description) {
      cardDescription = value.hero.description;
    } else if (value.knowService?.description) {
      cardDescription = value.knowService.description;
    }

    return { key, title: cardTitle, description: cardDescription };
  });

  const breadcrumb = [{ label: breadcrumbLabel, href: baseHref }];

  return (
    <section className="container mx-auto xl:my-section-xl">
      <nav
        className="mb-4 bg-blue bg-opacity-10 px-4 py-2 rounded inline-flex items-center text-sm font-medium text-blue"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:underline flex items-center">
          <HomeIcon className="h-5 w-5" aria-hidden="true" />
        </Link>
        {breadcrumb.map((item, idx) => (
          <span key={idx} className="flex items-center">
            <span className="mx-2">{">"}</span>
            {item.href ? (
              <Link href={item.href} className="hover:underline text-blue">
                {item.label}
              </Link>
            ) : (
              <span className="text-blue">{item.label}</span>
            )}
          </span>
        ))}
      </nav>

      <SectionHeader
        outlinetext={title}
        heading={title}
        subheading={subheading}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center content-center">
        {items.map(({ key, title, description }) => (
          <CustomCard
            key={key}
            title={<span className="text-blue">{title}</span>}
            description={
              <span className="text-sm text-gray-600 line-clamp-5">
                {description}
              </span>
            }
            button="Learn More"
            href={`${baseHref}/${key}`}
            responsiveCollapse
          />
        ))}
      </div>
    </section>
  );
};
