'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import * as HeroIcons from '@heroicons/react/24/outline';
import { CheckCircleIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import Link from "next/link";

export const CustomCard = ({
  icon,
  hero_icon,
  title,
  subheading,
  description,
  list,
  button,
  href,
  tag,
  hideChevron = false,
  responsiveCollapse
}) => {
  const HeroIconComponent = hero_icon ? HeroIcons[hero_icon] : null;

  const [isMobile, setIsMobile] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ✅ MOBILE COLLAPSE VIEW
  if (responsiveCollapse && isMobile) {
    return (
      <div className="relative bg-white rounded-xl shadow-sm border">
        <button
          onClick={() => setOpen(!open)}
          className="w-full px-6 py-4 flex justify-between items-center text-left"
        >
          <div className="flex items-center gap-3">
            {icon ? (
              <Image
                src={icon}
                alt={title}
                width={32}
                height={32}
                style={{ height: 'auto' }}
                className="object-contain"
              />
            ) : HeroIconComponent ? (
              <HeroIconComponent className="w-7 h-7 text-blue-500 bg-blue-100/50 rounded-md p-1" />
            ) : null}

            <span className="font-semibold text-sm text-gray-800">{title}</span>
          </div>

          <ChevronRightIcon
            className={`w-4 h-4  transition-transform ${open ? "rotate-90" : ""}`}
          />
        </button>

        {open && (
          <div className="px-8 pb-6 pt-0">
            {subheading && (
              <h4 className="text-blue-600 text-sm font-medium mb-3">{subheading}</h4>
            )}

            <p className="text-sm  mb-4">{description}</p>

            {list?.length > 0 && (
              <ul className="space-y-2">
                {list.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-green" />
                    <span className="font-thin text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {button && (
              <button
                type="button"
                className="text-red-600 flex items-center gap-1 text-sm font-medium mt-6 hover:underline"
              >
                {button}
                {!hideChevron && <ChevronRightIcon width={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative bg-white px-8 py-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <div className="mb-4">
        {icon ? (
          <Image
            src={icon}
            alt={title}
            width={32}
            height={32}
            style={{ height: 'auto' }}
            className="object-contain"
          />
        ) : HeroIconComponent ? (
          <HeroIconComponent className="w-8 h-8 text-blue-500 bg-blue-100/50 rounded-md p-1" />
        ) : null}
      </div>

      {tag && (
        <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {tag}
        </div>
      )}

      <h3 className="font-semibold text-base xl:text-lg text-gray-800 mb-1">{title}</h3>

      {subheading && (
        <h4 className="text-blue-600 text-sm xl:text-base font-medium mb-3">{subheading}</h4>
      )}

      <p className="text-sm xl:text-base  mb-4">{description}</p>

      {list && list.length > 0 && (
        <ul className="space-y-2 list-none">
          {list.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-green" />
              <span className="font-thin">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Button/link always at bottom */}
      <div className="mt-auto">
        {button && href ? (
          <Link
            href={href} target="_blank"
            className="text-red-600 flex items-center gap-1 text-sm xl:text-base font-medium mt-6 hover:underline transition-all duration-200"
          >
            {button}
            {!hideChevron && <ChevronRightIcon width={16} aria-hidden="true" />}
          </Link>
        ) : button ? (
          <button
            type="button"
            className="text-red-600 flex items-center gap-1 text-sm xl:text-base font-medium mt-6 hover:underline transition-all duration-200"
          >
            {button}
            {!hideChevron && <ChevronRightIcon width={16} aria-hidden="true" />}
          </button>
        ) : null}
      </div>
    </div>
  );

};
