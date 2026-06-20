"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { StarIcon } from "@heroicons/react/24/solid";
import data from "data/data.json";

import { RedCTA } from "components";

const Slider = dynamic(() => import("react-slick"), { ssr: false });
const { testimonialsData, founders } = data;

export const BlogContent = ({ blogContent }) => {
  const { author, coverImage, sections } = blogContent;
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <section className="container mx-auto py-10">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
    {/* Sidebar */}
    <aside className="lg:col-span-3 order-1">
      <div className="sticky top-36 p-4 rounded-lg space-y-4 pb-8 bg-gray-100/50">
        <div className="flex flex-col items-center space-y-1">
          <Image src="/icons/google.svg" alt="Google" width={40} height={40} />
          <span className="font-bold text-lg">5.0</span>
          <span className="text-sm text-gray-500">(Based On 125 Reviews)</span>
          <div className="flex space-x-1">
            {Array(5).fill(0).map((_, i) => (
              <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
            ))}
          </div>
        </div>

        <Slider {...settings}>
          {testimonialsData.map((t, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-4 px-4">
              <div className="border rounded-lg p-3 w-full space-y-2 bg-white">
                <div className="flex items-center gap-3">
                  <Image src={t.profileImage} width={40} height={40} className="rounded-full" alt={t.userName} />
                  <div className="flex flex-col">
                    <p className="font-semibold text-gray-800">
                      {t.userName} - {t.userRole}
                    </p>
                    <div className="flex space-x-1">
                      {Array(t.rating).fill(0).map((_, i) => (
                        <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">{t.reviewText}</p>
              </div>
            </div>
          ))}
        </Slider>

        <div className="flex justify-center">
          <RedCTA text="Book An Appointment" className="justify-center py-3 w-full mx-4 mt-8" />
        </div>
      </div>
    </aside>

    {/* Main Content */}
    <article className="order-2 lg:col-span-9 space-y-6 text-justify">
      {/* Author */}
      <div className="border-b border-gray-200">
        <div className="flex items-center gap-4">
          <Image src={author.avatar} alt={author.name} width={40} height={40} className="rounded-full object-cover" />
          <span className="font-bold text-lg">{author.name}</span>
        </div>
        <p className="text-gray-500 text-xs italic py-2 mt-2">{author.testimonial}</p>
      </div>

      {/* Cover Image */}
      <div className="relative w-full h-72">
        <Image src={coverImage} alt="Blog Image" fill className="object-cover" />
      </div>

      {/* Sections */}
      {sections.map((section) => (
        <section key={section.id} className="space-y-4">
          <div className="flex gap-3 mb-2 items-center">
            <Image src="/icons/book.svg" alt="Section Icon" width={40} height={40} />
            <h2 className="font-bold text-blue text-xl">{section.title}</h2>
          </div>
          {section.content.map((paragraph, idx) => (
            <p key={idx} className="text-gray-700 leading-6">{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  </div>
</section>

  );
};
