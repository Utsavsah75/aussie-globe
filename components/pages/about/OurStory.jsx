import React from "react";
import { SectionHeader } from "components/sections/SectionHeader";

export const OurStory = () => {
  return (
    <div className="py-section xl:py-section-md bg-gradient-to-b from-transparent via-blue-200 to-transparent">
      <div className=" container">
        <SectionHeader
          outlinetext="Our Story"
          heading="Guiding You with Integrity, Transparency, and Commitment"
          subheading=""
          showIcon={false}
        />
        <div className="mt-section-md flex flex-col md:flex-row items-stretch gap-8 lg:gap-24">
          <div className="flex-shrink-0 h-full ">
            <img
              src="/images/circle-map.svg"
              alt="Circle Map"
              className="lg:h-full h-64 w-auto object-contain mx-auto"
            />
          </div>

          <div className="flex flex-col w-full lg:w-2/3">
            <div className="text-base lg:text-lg max-w-xl mb-8">
              <p>
                At Aussieglobe, we believe that the journey to study, live, or
                work in Australia should be filled with opportunity, not
                confusion. Founded in 2019, we’ve proudly supported over 10,000+
                students and professionals in making Australia their second
                home.
              </p>
              <br />
              <p>
                We combine global reach with local expertise, offering
                customized education pathways and migration services that
                prioritize your goals, values, and future.
              </p>
            </div>

            <div className="flex gap-8 ">
              <img
                src="/1.png"
                alt="Image 1"
                className="lg:w-36 lg:h-36 h-24 w-24 object-cover"
              />
              <img
                src="/2.png"
                alt="Image 2"
                className="lg:w-36 lg:h-36 h-24 w-24 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
