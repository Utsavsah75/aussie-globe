import React from "react";
import { SectionHeader } from "components/sections/SectionHeader";
import data from "data/data.json";
import { RedCTA, BlueCTA } from "components";

export const StepJourney = () => {
  const { steps } = data;
  return (
    <div className=" py-section my-section xl:my-section-md bg-gradient-to-t from-blue-100 to-transparent ">
      <div className="container">
        <SectionHeader
          heading="Begin Your 4-Step Journey"
          subheading="Take the first step toward your study abroad goals."
        />
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-center flex-wrap lg:flex-nowrap gap-6 relative py-section">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="
              bg-white rounded-xl shadow-sm
              flex flex-row lg:flex-col
            
            px-4 py-6 relative text-start
            "
            >
              <div className="bg-blue text-white w-7 h-7 lg:w-10 lg:h-10 flex items-center justify-center rounded-full text-sm font-semibold mr-4 lg:mr-0 mb-0 lg:mb-4 flex-shrink-0">
                {step.number}
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-base text-gray whitespace-pre-line">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-[-32px] w-8 h-[2px] bg-blue"></div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="flex flex-col md:flex-row gap-4 w-full justify-center">
            <RedCTA
              text="Begin Your 4-Step Journey"
              className="w-full lg:w-auto justify-center py-3"
              href="/contact#location"
            />
            <BlueCTA
              text="Consult Our Experts Now!"
              className="w-full lg:w-auto justify-center py-3"
              href="tel:0285924713"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
