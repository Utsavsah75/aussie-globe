"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";


//  Dummy blog data
const blogs = [
  {
    id: 1,
    title: "10 Tips for Better Web Design",
    category: "Design",
    excerpt:
      "Discover key principles to create engaging and visually appealing web designs that convert visitors into users.",
    image: "/images/blog1.jpg",
    author: { name: "John Doe", date: "Oct 20, 2025" },
    tags: ["web", "design", "ui"],
  },
  {
    id: 2,
    title: "Mastering React Hooks",
    category: "Development",
    excerpt:
      "Hooks let you use state and other React features without writing a class. Learn how to use them effectively.",
    image: "/images/blog2.jpg",
    author: { name: "Jane Smith", date: "Nov 1, 2025" },
    tags: ["react", "javascript", "frontend"],
  },
  {
    id: 3,
    title: "Next.js for Static Site Generation",
    category: "Web Dev",
    excerpt:
      "Learn how Next.js enables fast static site generation and hybrid rendering for optimal performance.",
    image: "/images/blog3.jpg",
    author: { name: "Alan White", date: "Sep 25, 2025" },
    tags: ["nextjs", "ssg", "performance"],
  },
  {
    id: 4,
    title: "Building Accessible Websites",
    category: "Accessibility",
    excerpt:
      "Accessibility ensures that everyone can use your website. Follow these steps to meet accessibility standards.",
    image: "/images/blog4.jpg",
    author: { name: "Emma Brown", date: "Aug 14, 2025" },
    tags: ["a11y", "design", "usability"],
  },
  {
    id: 5,
    title: "Optimizing SEO for Modern Websites",
    category: "Marketing",
    excerpt:
      "SEO is evolving fast. Learn how to adapt your strategy to rank better in 2025 and beyond.",
    image: "/images/blog5.jpg",
    author: { name: "Chris Johnson", date: "Jul 5, 2025" },
    tags: ["seo", "marketing", "content"],
  },
  {
    id: 6,
    title: "Why TypeScript Improves Developer Experience",
    category: "Programming",
    excerpt:
      "TypeScript adds static typing to JavaScript. Find out how it helps you build scalable, maintainable codebases.",
    image: "/images/blog6.jpg",
    author: { name: "Sophia Lee", date: "Jun 18, 2025" },
    tags: ["typescript", "javascript", "coding"],
  },
];

// Simple slug generator
const generateSlug = (title) =>
  title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

export const SearchOverlay = ({ setSearchOpen }) => {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [visibleCount, setVisibleCount] = useState(5);

  // Lazy filtering — only runs when searchTerm changes
  const filteredBlogs = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase();
    return blogs.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        b.excerpt.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setSearchTerm(query);
      setIsSearching(false);
      setVisibleCount(5); // reset count
    }, 300);
  };

  return (
    <div className="py-4 px-section">
      {/* Search Input */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter search term and press Go"
          className="w-full p-3 border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
        />
        <button
          onClick={handleSearch}
          disabled={isSearching}
          className="bg-red text-white px-4 py-3 rounded-md font-semibold flex items-center justify-center"
        >
          {isSearching ? (
            <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5" />
          ) : (
            <MagnifyingGlassIcon className="h-6 w-6 text-white" />
          )}
        </button>
      </div>

      {/* Search Results */}
      <div className="mt-4 space-y-4 max-h-[600px] overflow-y-auto">
        {searchTerm && !isSearching && filteredBlogs.length === 0 && (
          <p className="text-gray-700 mt-3 text-center">No results found.</p>
        )}

        {filteredBlogs.slice(0, visibleCount).map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${generateSlug(blog.title)}`}
            onClick={() => setSearchOpen(false)}
            className="flex gap-3 items-start border-b pb-2 last:border-0 hover:bg-secondary/20 p-2 rounded-md transition"
          >
            <div className="w-36 h-24 rounded-md overflow-hidden relative">
              <Image
                src={blog.image}
                fill
                alt={blog.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-secondary">{blog.title}</h4>
              <p className=" text-sm line-clamp-3">
                {blog.excerpt}
              </p>
              <span className="text-gray-500 text-xs mt-1 block">
                {blog.author.date} · {blog.category}
              </span>
            </div>
          </Link>
        ))}

        {/* Find More Button */}
        {filteredBlogs.length > visibleCount && (
          <div className="text-center mt-4">
            <button
              onClick={() => setVisibleCount((prev) => prev + 5)}
              className="px-5 py-2 bg-secondary text-white rounded-md hover:bg-secondary/80 transition"
            >
              Find More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
