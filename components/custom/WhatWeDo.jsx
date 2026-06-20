import React from "react";
import data from "data/data.json";

export const WhatWeDo = () => {
  const { topSection, bottomBanner } = data.whatWeDo;

  return (
    <>
      {/* Top Section: Image + Text */}
      <div className="bg-white container py-section xl:py-section-md">
        <div className=" grid gap-4 lg:gap-6 items-start">
          {/* Left: Text */}
          <div className="flex flex-col justify-start space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue">
              {topSection.heading}
            </h2>
          </div>

          {/* Right: Image */}
          {/* Right: Text + Image */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
            {/* Text Section */}
            <div className=" col-span-2 h-full flex flex-col">
              {topSection.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg md:text-lg text-justify leading-relaxed pb-2"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Image */}
            <div className=" col-span-1">
              <img
                src={topSection.image.src}
                alt={topSection.image.alt}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner Section: BG-Secondary with Images */}
      <div className={`${bottomBanner.bgColor} container py-section`}>
        <div className=" flex flex-col items-center space-y-8">
          <h2 className="text-2xl lg:text-4xl font-bold text-blue">
            {bottomBanner.heading}
          </h2>

          <div className="flex flex-wrap justify-center gap-6">
            {bottomBanner.certifications.map((cert, idx) => (
              <img
                key={idx}
                src={cert.src}
                alt={cert.alt}
                className="h-44 md:h-44 object-contain rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
