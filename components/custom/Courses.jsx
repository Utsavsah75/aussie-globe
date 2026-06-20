"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import data from "data/data.json";

export const Courses = () => {
  const { courses } = data;

  if (!courses || courses.length === 0) return null;

  return (
    <div className="w-full mx-auto max-w-6xl px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {courses.map((course, idx) => (
          <Link
            key={idx}
            href={`/courses/${course.slug}`} 
            className="group"
          >
            <article
              tabIndex={0}
              className="flex flex-col border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 h-full"
              role="article"
              aria-label={`Course: ${course.title}`}
            >
              {course.image && (
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-32 rounded-lg object-cover mb-4 flex-shrink-0"
                  loading="lazy"
                  decoding="async"
                />
              )}

              <div className="flex items-center justify-between mb-2 text-gray-900 group-hover:text-red-500">
                <h3 className="font-bold text-lg">{course.title}</h3>
                <ArrowUpRightIcon className="w-5 h-5" aria-hidden="true" />
              </div>

              {/* Show first paragraph from first section */}
              <p className=" text-sm flex-grow line-clamp-3">
                {course.sections[0].content[0]}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
};
