"use client";

import Slider from "react-slick";
import { Testimonial } from "./Testimonial";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import data from "data/data.json";

export const TestimonialList = () => {
  const { testimonialsData } = data; 

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    swipeToSlide: true,
    swipe: true,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, arrows: false },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1, arrows: false },
      },
    ],
    appendArrows: (arrows) => (
      <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-between px-6">
        {arrows}
      </div>
    ),
  };

  return (
    <section className="container py-section xl:py-section-md relative">
      <div className=" mx-auto">
        <Slider {...settings}>
          {testimonialsData.map((testimonial, idx) => (
            <div key={idx} className="px-2 lg:px-4">
              <div className="mx-auto w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-none">
                <div className="relative w-full">
                  <Testimonial {...testimonial} />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};
