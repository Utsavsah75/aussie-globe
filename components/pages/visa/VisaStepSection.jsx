import React from "react";
import data from "@/data/data.json";
import { SectionHeader } from "components/sections/SectionHeader";
import * as HeroIcons from "@heroicons/react/24/solid";
import { RedCTA } from "components";

export const VisaStepSection = () => {
  const { visaSteps } = data;

  return (
    <div className="bg-gradient-to-t from-blue-500/50 to-transparent w-full py-section my-section-md">
      <div className="container">
        <SectionHeader
          heading="A Simple 5-Step Visa Application Process"
          subheading="From your first consultation to visa lodgement, we guide you every step of the way clearly, quickly, and confidently."
          showIcon={false}
        />

        <div className=" py-section relative ">
          <div className="hidden lg:grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 relative">
            {visaSteps.slice(0, 3).map((step, index) => {
              const IconComponent = HeroIcons[step.icon];
              return (
                <div
                  key={step.icon}
                  className="bg-white rounded-xl shadow-sm flex flex-col px-4 py-6 relative"
                >
                  <div className="bg-blue w-10 h-10 flex items-center justify-center rounded-full mb-4">
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray whitespace-pre-line">
                    {step.description}
                  </p>

                  {index < 2 && (
                    <div className="absolute top-1/2 right-[-32px] w-8 h-[2px] bg-blue hidden lg:block"></div>
                  )}

                  {index === 2 && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-14 bg-blue hidden lg:block"></div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="hidden lg:grid grid-cols-3 gap-6 items-start relative">
            <div className="mt-auto">
              <RedCTA
                text="Start Your 5-Step Journey"
                className="py-3 mb-section"
              />
            </div>

            {visaSteps.slice(3, 5).map((step, index) => {
              const IconComponent = HeroIcons[step.icon];
              return (
                <div
                  key={step.icon}
                  className="bg-white rounded-xl shadow-sm flex flex-col px-4 py-6 relative"
                >
                  <div className="bg-blue w-10 h-10 flex items-center justify-center rounded-full mb-4">
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray whitespace-pre-line">
                    {step.description}
                  </p>

                  {index === 0 && (
                    <div className="absolute top-1/2 right-[-32px] w-8 h-[2px] bg-blue hidden lg:block"></div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col lg:hidden mt-12 relative items-center">
            <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-[calc(10%+3rem)] w-[2px] bg-blue z-0"></div>

            {visaSteps.map((step, index) => {
              const IconComponent = HeroIcons[step.icon];
              const isLast = index === visaSteps.length - 1;

              return (
                <div
                  key={step.icon}
                  className={`relative flex flex-col items-center z-10 ${
                    !isLast ? "mb-8" : ""
                  }`}
                >
                  <div className="bg-white rounded-xl shadow-sm flex flex-col items-center px-4 py-6">
                    <div className="bg-blue w-10 h-10 flex items-center justify-center rounded-full mb-4 relative z-10">
                      {IconComponent && (
                        <IconComponent className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-2 text-center">
                      {step.title}
                    </h3>
                    <p className="text-base text-gray whitespace-pre-line text-center">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="mt-6">
              <RedCTA
                text="Start Your 5-Step Journey"
                className="py-3 mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
