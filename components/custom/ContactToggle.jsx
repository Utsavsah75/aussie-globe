'use client';

import { useEffect, useRef, useState } from 'react';
import { PhoneIcon, ChatBubbleLeftEllipsisIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

export const ContactToggle = () => {
  const containerRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const phoneNumber = '0402575591';
  const whatsappNumber = '0402575591';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      setIsTouchDevice(hasCoarsePointer);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setExpanded(false);
      }
    };

    // Only add listener if touch device
    const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;

    if (isTouch) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      if (isTouch) {
        document.removeEventListener('mousedown', handleClickOutside);
      }
    };
  }, []);


  // Hover handlers
  const handleMouseEnter = () => {
    if (!isTouchDevice) setExpanded(true);
  };
  const handleMouseLeave = () => {
    if (!isTouchDevice) setExpanded(false);
  };

  // Click toggle for touch devices
  const handleClick = () => {
    if (isTouchDevice) setExpanded((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      className={`fixed right-0 bottom-[10vh] md:bottom-[30vh] bg-white rounded-l-lg shadow-md overflow-hidden transition-all duration-300`}
      style={{ width: expanded ? '12rem' : '3.5rem' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Call Us */}
      <a
        href={`tel:${phoneNumber}`}
        className="flex items-center px-3 lg:px-5 py-4 hover:bg-gray-100 transition-all duration-300"
        onClick={handleClick}
      >
        <PhoneIcon className="text-red shrink-0" width={28} />
        {expanded && (
          <span className="ml-3 text-base font-medium text-gray-800 whitespace-nowrap">
            Call Us
          </span>
        )}
        {expanded && (
          <ChevronRightIcon
            className="text-gray-400 shrink-0 ml-auto lg:ml-auto"
            width={28}
          />
        )}
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/61402575591`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center px-3 lg:px-5 py-4 hover:bg-gray-100 transition-all duration-300"
        onClick={handleClick}
      >
        <ChatBubbleLeftEllipsisIcon className="text-green shrink-0" width={28} />
        {expanded && (
          <span className="ml-3 text-base font-medium text-gray-800 whitespace-nowrap">
            WhatsApp
          </span>
        )}
        {expanded && (
          <ChevronRightIcon
            className="text-gray-400 shrink-0 ml-auto lg:ml-auto"
            width={28}
          />
        )}
      </a>
    </div>
  );
};
