import React from "react";
import { SectionHeader } from "components/sections/SectionHeader";

export const MissionVision = () => {
  return (
    <div className=" container py-section xl:py-section-md">
      <SectionHeader
  outlinetext="Mission & Vision"
  heading="Empowering Your Journey with Expertise, Integrity, and Care"
  subheading="At Aussieglobe, we guide every student and migrant with personalized, ethical, and reliable support — turning aspirations into achievable realities."
  showIcon={false}
/>

      <div className="mt-10 flex flex-col md:flex-row gap-8 mx-auto">
        <div
          className="
            relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 
            flex lg:flex-col lg:items-center
            px-6 lg:py-8 py-4 flex-1 w-full
          "
        >
          <img
            src="/icons/arrow-box.svg"
            alt="Our Mission"
            className="w-12 h-12 mr-4 lg:mr-0 mb-0 lg:mb-4 flex-shrink-0"
          />

          <div className="text-left lg:text-center">
            <h3 className="text-base xl:text-lg font-semibold text-gray-800 mb-2">
              Our Mission
            </h3>
            <p className="text-sm xl:text-base ">
              To provide personalized and ethical migration and education services
              tailored to your future goals.
            </p>
          </div>
        </div>

        <div
          className="
            relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 
            flex lg:flex-col lg:items-center
            px-6 lg:py-8 py-4 flex-1 w-full
          "
        >
          <img
            src="/icons/bulb-box.svg"
            alt="Our Vision"
            className="w-12 h-12 mr-4 lg:mr-0 mb-0 lg:mb-4 flex-shrink-0"
          />

          <div className="text-left lg:text-center">
            <h3 className="text-base xl:text-lg font-semibold text-gray-800 mb-2">
              Our Vision
            </h3>
            <p className="text-sm xl:text-base ">
              To empower students and migrants with trustworthy guidance for a
              successful future in Australia.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
