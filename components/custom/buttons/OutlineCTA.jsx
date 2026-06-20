"use client";

import Link from "next/link";

export const OutlineCTA = ({ text, href, className = "" }) => {
  if (href) {
    return (
      <Link
        href={href}
        target="_blank"
        className={`w-full  inline-flex items-center justify-center border border-white text-white bg-transparent hover:bg-white/10 font-medium text-sm xl:text-md  px-4 py-2  rounded-md transition duration-200 ${className}`}
      >
        {text}
      </Link>
    );
  }

  return (
    <button
      className={`w-full  inline-flex items-center justify-center border border-white text-white bg-transparent hover:bg-white/10 font-medium px-4 py-2 rounded-md transition duration-200 ${className}`}
    >
      {text}
    </button>
  );
};
