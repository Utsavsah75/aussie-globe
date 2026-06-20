import React from "react";
import Link from "next/link";
import data from "data/data.json";
import { ClockIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

export const RelatedArticle = ({ currentSlug }) => {
  const { blogs } = data;

  const visiblePosts = currentSlug
    ? blogs.filter(b => generateSlug(b.heading) !== currentSlug)
    : blogs;

  return (
    <section aria-labelledby="related-articles-heading" className="max-w-screen-xl mx-auto py-section-lg space-y-6">
      <h3 id="related-articles-heading" className="text-left font-bold text-blue text-2xl">
        Related Articles
      </h3>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((blog, idx) => {
          const slug = generateSlug(blog.heading);
          return (
            <Link key={idx} href={`/blog/${slug}`} className="group">
              <article
                tabIndex={0}
                className="flex flex-col border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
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
                  {blog.date && (
                    <time dateTime={blog.date}>
                      {new Date(blog.date).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  )}
                  {blog.duration && (
                    <span className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" aria-hidden="true" />
                      {blog.duration}
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-lg text-gray-900 group-hover:text-red-500">{blog.heading}</h4>
                  <ArrowUpRightIcon className="w-3 h-3 text-red-500 items-center" aria-hidden="true" />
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
                    {blog.tags.map(tag => (
                      <span key={tag} className="text-xs bg-red-100 text-red-400 rounded-full px-3 py-0.5">{tag}</span>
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

const generateSlug = (heading) =>
  heading.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

