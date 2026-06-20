'use client';

import Link from "next/link";

export const BlueCTA = ({ text, href, className = "" }) => {
  const baseClasses = `
    w-full 
    inline-flex 
    justify-center 
    whitespace-nowrap 
    bg-blue 
    hover:opacity-90 
    text-white 
    font-medium 
    text-sm xl:text-md 
    px-4 py-2 
    rounded-md 
    transition 
    duration-200 
    ${className}
  `;

  if (href) {
    return <Link href={href} target="_blank" className={baseClasses}>{text}</Link>;
  }

  return <button className={baseClasses}>{text}</button>;
};
