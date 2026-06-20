"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import data from "data/data.json";
import { SectionHeader } from "components/sections/SectionHeader";
import { ClockIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const generateSlug = (heading) =>
  heading.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

export const       ResourcesBlock = () => {
  const scrollRef = useRef(null);
  const { blogs } = data;
  const [isPhone, setIsPhone] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Responsive check
  useEffect(() => {
    const handleResize = () => setIsPhone(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Categories from blog tags
  const categories = ["All", ...new Set(blogs.flatMap(blog => blog.tags || []))];

  // Filter blogs based on selected category
  const filteredBlogs = blogs.filter(
    (blog) =>
      selectedCategory === "All" || blog.tags?.includes(selectedCategory)
  );

  const initialCount = isPhone ? 3 : 6;
  const visiblePosts = filteredBlogs.slice(0, initialCount);

  return (
    <section id="blog"aria-labelledby="resource-hub-heading" className=" container py-section xl:py-section-md space-y-8">
      <SectionHeader
        outlinetext=""
        heading="Browse Our Resource Hub"
        subheading="Find everything you need to know about studying abroad, migration pathways, visas, and career opportunities."
        showIcon={false}
      />

      <div className="relative my-6">
        {/* Left Arrow */}
        <button
          onClick={() => scrollRef.current.scrollBy({ left: -150, behavior: "smooth" })}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/20 rounded-full hover:bg-white/30 sm:flex hidden"
        >
          <ChevronLeftIcon className="w-5 h-5 text-white" />
        </button>

        {/* Scrollable Container */}
        <div className="flex justify-center">
          <div
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto scroll-hidden whitespace-nowrap"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 text-sm sm:text-base md:text-lg font-medium transition-all duration-200 border-b-2 pb-1 text-center ${selectedCategory === category
                    ? "text-blue border-blue"
                    : "text-gray border-transparent hover:border-blue"
                  }`}
                style={{ width: "auto" }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scrollRef.current.scrollBy({ left: 150, behavior: "smooth" })}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/20 rounded-full hover:bg-white/30 sm:flex hidden"
        >
          <ChevronRightIcon className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Blog Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((blog, idx) => {
          const slug = generateSlug(blog.heading);
          return (
            <Link key={idx} href={`/blog/${slug}`} className="group">
              <article
                tabIndex={0}
                className="w-full flex flex-col border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
                role="article"
                aria-label={`Blog post: ${blog.heading}`}
              >
                {blog.coverImage && (
                  <img
                    src={blog.coverImage}
                    alt={blog.heading}
                    className="w-full h-48 rounded-lg object-cover mb-4 flex-shrink-0"
                    loading="lazy"
                    decoding="async"
                  />
                )}

                <div className="flex justify-between text-gray-500 text-xs mb-2">
                  <time dateTime={blog.date}>
                    {blog.date
                      ? new Date(blog.date).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                      : ""}
                  </time>

                  {blog.duration && (
                    <span className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" aria-hidden="true" />
                      {blog.duration}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mb-2 text-gray-900 group-hover:text-red-500">
                  <h3 className="font-bold text-lg">{blog.heading}</h3>
                  <ArrowUpRightIcon className="w-5 h-5" aria-hidden="true" />
                </div>

                <p className=" text-sm mb-3 flex-grow">{blog.description}</p>

                {blog.author?.name && (
                  <div className="flex items-center mb-3">
                    {blog.author.avatar && (
                      <img
                        src={blog.author.avatar}
                        alt={`Photo of ${blog.author.name}`}
                        className="w-5 h-5 rounded-full object-cover mr-2"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <span className="text-gray-500 text-xs">{blog.author.name}</span>
                  </div>
                )}

                {blog.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-2">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-red-100 text-red-400 rounded-full px-3 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
