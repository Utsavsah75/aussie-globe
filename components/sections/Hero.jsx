"use client";

import {
  RedCTA,
  OutlineCTA,
  ConsultationForm,
  ContactToggle,
} from "components";
import {
  CheckCircleIcon,
  HomeIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

const Hero = ({
  statusItems,
  heading,
  heading1,
  heading2,
  colorText,
  description,
  featureList,
  searchBar,
  redCTA,
  outlineCTA,
  showForm,
  showContactToggle,
  testimonial,
  breadcrumb,
  image,
  classname,
}) => {
  return (
    <section
      aria-labelledby="home-heading"
      className={`
    relative flex flex-col lg:flex-row
    items-center justify-center
    w-full mt-[3rem] lg:mt-[4rem] xl:mt-[8rem] py-section
    bg-gradient-to-r from-blue to-blue-500
    gap-6 lg:gap-0
    overflow-hidden
    ${classname}
  `}
    >
      <div className="container mx-auto w-full flex flex-col md:flex-row items-start justify-between gap-6">
        <div className="w-full text-white md:max-w-3xl md:mx-auto lg:mx-0 lg:w-1/2">
          {breadcrumb && (
            <nav
              className="mb-4 bg-white bg-opacity-10 rounded-md px-4 py-2 inline-flex items-center text-sm font-medium"
              aria-label="Breadcrumb"
            >
              {/* Home link */}
              <Link
                href="/"
                className="text-white hover:underline flex items-center"
              >
                <HomeIcon className="h-5 w-5" aria-hidden="true" />
              </Link>

              {/* Normalize breadcrumb to array if it's a string */}
              {(Array.isArray(breadcrumb) ? breadcrumb : [{ label: breadcrumb, href: null }]).map((item, idx) => (
                <span key={idx} className="flex items-center text-white">
                  <span className="mx-2">{">"}</span>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="hover:underline font-thin"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-thin">{item.label}</span>
                  )}
                </span>
              ))}

            </nav>
          )}

          {statusItems?.length > 0 && (
            <div className="flex items-center gap-2 lg:gap-6 pb-4">
              {statusItems.map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1 lg:gap-2 bg-white/10 px-2 py-1.5 xl:px-4 xl:py-2 rounded lg:rounded-lg"
                  role="status"
                  aria-label={label}
                >
                  <Icon className="text-yellow w-4 xl:w-5" aria-hidden="true" />
                  <span className="text-white text-xs xl:text-sm font-thin">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <h1 id="home-heading" className="text-4xl xl:text-5xl font-bold">
            {heading}
            <span className="block text-blue-500">{heading1}</span>
            <span className="block">
              {heading2}
              {colorText && <span className="text-yellow">{colorText}</span>}
            </span>
          </h1>

          {description && (
            <p className="pt-4 text-md xl:text-lg text-white/90">
              {description}
            </p>
          )}

          {searchBar?.show && (
            <div className="relative w-full">
              <input
                type="text"
                placeholder={searchBar.placeholder || "Search..."}
                className="w-full rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-400 px-4 pr-10 py-2 text-sm
    focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none my-section"
              />

              <MagnifyingGlassIcon className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          )}
          {featureList?.length > 0 && (
            <ul className="mt-6 space-y-2 list-none">
              {featureList.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircleIcon
                    width={20}
                    className="text-green"
                    aria-hidden="true"
                  />
                  <span className="font-thin">{item}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-4 w-full pe-4">
            {redCTA?.show && (
              <RedCTA
                text={redCTA.text}
                className="w-full lg:w-auto justify-center "
                href={redCTA.href}
              />
            )}
            {outlineCTA?.show && (
              <OutlineCTA
                text={outlineCTA.text}
                href={outlineCTA.href}
                className="w-full lg:w-auto justify-center "
              />
            )}
          </div>

          {/* Cards Row: Testimonial + Success Rate */}
          {testimonial?.text && (
            <div className="mt-8 hidden md:flex flex-wrap gap-4 items-stretch">
              {/* Testimonial Card */}
              <div className="bg-white/10 text-white p-4 rounded-lg shadow-md max-w-md flex-1 flex flex-row gap-4 items-start">
                {/* Author Image */}
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                )}

                {/* Testimonial Content */}
                <div className="flex-1 flex flex-col gap-1">
                  <p className="font-thin text-sm">{testimonial.text}</p>
                  <span className="block text-xs text-gray-200 font-medium">
                    - {testimonial.author}
                  </span>

                  {/* Star Rating */}
                  {testimonial.stars && (
                    <div className="flex gap-1 mt-1 ">
                      {Array.from({ length: testimonial.stars }).map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 0 0-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 0 0-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.958a1 1 0 0 0-.364-1.118L2.064 9.385c-.784-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958z" />
                        </svg>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Success Rate Card */}
              <div className="bg-white/10 text-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center flex-[0_0_auto]">
                <span className="text-3xl font-bold text-white">98%</span>
                <span className="text-sm font-thin mt-1 text-center">
                  Success Rate
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end">
          {showForm && <ConsultationForm />}
          {image && !showForm && (
            <img
              src={image}
              alt="Hero Graphic"
              className="h-auto object-contain max-h-[400px]"
            />
          )}

          {showContactToggle && (
            <div className=" z-30">
              <ContactToggle />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
