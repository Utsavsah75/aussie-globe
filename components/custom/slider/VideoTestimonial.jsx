"use client";

import { SectionHeader } from "components/sections/SectionHeader";
import data from "data/data.json";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

export const VideoTestimonial = ({ heading = true, className = "" }) => {
  const { videos } = data;
  const tiktokURL = "https://www.tiktok.com/@aussieglobe_city";

  return (
    <section className={` container mx-auto relative ${className}`}>
      {heading && (
        <SectionHeader
          heading="Real Stories. Real Success."
          subheading="Watch how students and migrants turned their dreams into reality with our expert guidance."
        />
      )}

      {/* Container for Swiper + arrows */}
      <div className="relative mt-8 md:px-section-md overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{
            nextEl: ".video-next",
            prevEl: ".video-prev",
          }}
          pagination={{
            el: ".video-pagination",
            clickable: true,
          }}
          spaceBetween={24}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-12"
        >
{videos.map((video, idx) => (
  <SwiperSlide key={idx}>
    <a
      href={video.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative w-full rounded-lg overflow-hidden shadow-lg"
    >
      <video
        src={video.src}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
        ref={(el) => {
          if (!el) return
          el.onmouseenter = () => el.play()
          el.onmouseleave = () => el.pause()
        }}
      />

      <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 pointer-events-none">
        <h3 className="text-white text-md font-semibold">
          {video.title}
        </h3>
        <p className="text-white text-xs mt-1">{video.desc}</p>
      </div>
    </a>
  </SwiperSlide>
))}


        </Swiper>
        {/* --- Navigation Arrows Fully Visible --- */}
        <div className="video-prev absolute left-2 top-1/2 -translate-y-1/2 z-20 cursor-pointer text-gray-700 hover:text-blue-600">
          <span className="text-3xl">&#10094;</span>
        </div>

        <div className="video-next absolute right-2 top-1/2 -translate-y-1/2 z-20 cursor-pointer text-gray-700 hover:text-blue-600">
          <span className="text-3xl">&#10095;</span>
        </div>

        {/* --- Pagination Below Slider --- */}
        <div className="video-pagination mt-4 flex justify-center gap-2 px-6"></div>
      </div>
    </section>
  );
};
