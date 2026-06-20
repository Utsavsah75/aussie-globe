"use client";

import React from "react";
import { SectionHeader } from "components/sections/SectionHeader";
import Slider from "react-slick";
import data from "data/data.json";
import { UserCircleIcon } from "@heroicons/react/24/solid";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const sliderSettings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  swipe: true,
  swipeToSlide: true,
  touchMove: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

export const AdvisorSection = () => {
  const { advisors } = data;

  return (
    <div className=" container py-section xl:py-section-md">
      <SectionHeader
        outlinetext="Meet Our Experts"
        heading="A Team of Certified Advisors You Can Trust"
        subheading=""
        showIcon={false}
      />

      <Slider {...sliderSettings}>
        {advisors.map((advisor, index) => (
          <div key={index} className="my-4 px-2 mt-section-md h-full overflow-visible">
            <div className="h-full bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center shadow-inner overflow-hidden">
                <img src={advisor.image} alt="Advisor Image" />
              </div>

              <div className="space-y-1">
                <p className="text-lg font-bold text-gray-900">{advisor.name}</p>
                <p className="text-sm font-semibold text-blue">{advisor.designation}</p>
                {advisor.registrationNumber && (
                  <p className="text-xs font-medium text-gray-500">
                    Reg No: {advisor.registrationNumber}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};
