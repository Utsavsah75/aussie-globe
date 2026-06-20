'use client';

import React from "react";
import Link from "next/link";
import { SectionHeader } from "components/sections/SectionHeader";
import { ClockIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import data from "data/data.json";

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

// Generate slug from heading
const generateSlug = (heading) =>
  heading.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

const BlogCardHorizontal = ({ blog, className }) => {
  const { date, duration, heading, description, author, image, tags } = blog;
  const slug = generateSlug(heading);

  return (
    <Link href={`/blog/${slug}`} className="w-full">
      <article
        className={`flex flex-col sm:flex-row border border-gray-200 rounded-xl p-4 shadow transition-shadow duration-200 cursor-pointer ${className}`}
      >
        <img
          src={image || blog.coverImage}
          alt={heading}
          className="w-full sm:w-36 h-48 sm:h-auto rounded-lg object-cover flex-shrink-0 mb-4 sm:mb-0"
          loading="lazy"
        />

        <div className="flex flex-col justify-between flex-grow sm:ml-4">
          <div className="flex justify-between text-gray-500 text-xs mb-2">
            <time dateTime={date}>{formatDate(date)}</time>
            <span className="flex items-center gap-1">
              <ClockIcon className="w-4 h-4 text-gray-500" />
              {duration}
            </span>
          </div>

          <div className="flex items-center justify-between text-gray-900 hover:text-red-500">
            <h3 className="font-bold text-lg">{heading}</h3>
            <ArrowUpRightIcon className="w-4 h-4" />
          </div>

          <p className=" text-sm mb-3">{description}</p>

          <div className="flex items-center mb-3">
            {author?.avatar && (
              <img
                src={author.avatar}
                alt={author.name}
                className="w-5 h-5 rounded-full object-cover mr-2"
                loading="lazy"
              />
            )}
            <span className="text-gray-500 text-xs">{author?.name}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags?.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-red-100 text-red-400 rounded-full px-3 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
};

const BlogCardVertical = ({ blog, className }) => {
  const { date, duration, heading, description, author, tags, coverImage } = blog;
  const slug = generateSlug(heading);

  return (
    <article
      className={`relative border border-gray-200 rounded-xl overflow-hidden shadow transition-shadow duration-200 cursor-pointer ${className}`}
    >
      {/* Background Image */}
      <img
        src={coverImage}
        alt={heading}
        className="w-full h-64 md:h-auto object-cover"
        loading="lazy"
      />

      {/* Overlay Text */}
      <Link href={`/blog/${slug}`} className="w-full">
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-white/90 to-transparent p-4 flex flex-col bg-white rounded-lg mx-auto">
          <div className="flex justify-between text-gray-500 text-[11px] mb-1.5">
            <time dateTime={date}>{formatDate(date)}</time>
            <span className="flex items-center gap-1">
              <ClockIcon className="w-3.5 h-3.5 text-gray-500" />
              {duration}
            </span>
          </div>

          <div className="flex items-start justify-between mb-1 hover:text-red-500">
            <h3 className="font-semibold leading-tight pr-2 text-lg">{heading}</h3>
            <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
          </div>

          <p className=" text-md line-clamp-2 mb-2">{description}</p>

          <div className="flex items-center my-2">
            {author?.avatar && (
              <img
                src={author.avatar}
                alt={author.name}
                className="w-4 h-4 rounded-full object-cover mr-1.5"
                loading="lazy"
              />
            )}
            <span className="text-gray-500 text-[11px]">{author?.name}</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <span
                key={tag}
                className="text-[11px] bg-red-100 text-red-400 rounded-full px-2 py-[2px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
};

export const BlogView = ({ showHeader = true }) => {
  const { blogs } = data;

  if (!blogs || blogs.length === 0) return null;

  return (
    <div className="container py-section xl:py-section-md">
      {showHeader && <SectionHeader heading="Our Recent Blogs" />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 py-section">
        <div className="flex flex-col justify-between gap-2 h-full">
          {blogs.slice(0, 2).map((blog, idx) => (
            <BlogCardHorizontal key={idx} blog={blog} className="" />
          ))}
        </div>

        {blogs[2] && <BlogCardVertical blog={blogs[2]} className="hidden lg:block" />}
      </div>
    </div>
  );
};
