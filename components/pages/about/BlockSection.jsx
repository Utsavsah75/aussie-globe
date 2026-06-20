import React from "react";
import data from "data/data.json";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export const BlockSection = () => {
  const { WhyChooseList } = data;
  return (
    <div className="bg-gradient-to-r from-blue to-blue-500 text-white my-section xl:my-section-md ">
      <div className=" container py-section">
        <h2 className="font-semibold text-2xl lg:text-4xl text-center mb-section-md">
          What Makes <span className="text-yellow">Aussieglobe</span> Different?
        </h2>

        <div className=" flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-1/2 order-3 lg:order-1 space-y-4">
            <p className="text-lg font-semibold">
              You’re Not Just a Case Number, You’re Our Priority. <br />
              We’re more than agents—we’re partners in your journey. <br />{" "}
              Here’s what sets us apart:
            </p>
            <ul className="space-y-4 pt-2">
              {WhyChooseList.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircleIcon
                    width={20}
                    className="text-green"
                    aria-hidden="true"
                  />
                  <span className="font-thin">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-1/2 order-2 lg:order-2">
            <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
              <img
                src="/images/aussie-globe-img1.jpg"
                alt="Video Preview"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
