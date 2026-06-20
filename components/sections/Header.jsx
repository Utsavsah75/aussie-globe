"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { RedCTA } from "components/custom/buttons/RedCTA";
import { SearchOverlay } from "components/custom/SearchOverlay";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  MagnifyingGlassIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

import data from "data/data.json";

const HEADER_HEIGHT = 65;

const Header = () => {
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(data.locations[0]);
  const dropdownRef = useRef(null);

  // Mount mobile menu with animation
  useEffect(() => {
    if (mobileMenuOpen) setMenuVisible(true);
    else {
      const timer = setTimeout(() => setMenuVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [mobileMenuOpen]);

  // Close location dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowLocationDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { navItems, locations } = data;

  // --- Framer Motion variants ---
  const submenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto" },
  };

  const MobileSubmenu = ({ items, depth = 0 }) => {
    const [openSubmenus, setOpenSubmenus] = useState({});

    const toggleSubmenu = (title) => {
      setOpenSubmenus((prev) => ({ ...prev, [title]: !prev[title] }));
    };

    return (
      <ul
        className={`${depth > 0 ? "ml-4" : ""
          } flex flex-col gap-2 text-base font-normal`}
      >
        {items.map(({ title, link, submenu }) => (
          <li key={title}>
            {submenu && submenu.length > 0 ? (
              <>
                <button
                  type="button"
                  onClick={() => toggleSubmenu(title)}
                  className="w-full flex items-center justify-between py-2"
                >
                  <span>{title}</span>
                  {openSubmenus[title] ? (
                    <ChevronUpIcon className="h-5 w-5" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5" />
                  )}
                </button>

                <AnimatePresence>
                  {openSubmenus[title] && (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={submenuVariants}
                      transition={{ duration: 0.3 }}
                    >
                      <MobileSubmenu items={submenu} depth={depth + 1} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <a
                href={link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {title}
              </a>

            )}
          </li>
        ))}
      </ul>
    );
  };

  const Submenu = ({ items, depth = 0 }) => {
    const [hoveredSub, setHoveredSub] = useState(null);

    return (
      <AnimatePresence>
        {items && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className={`absolute bg-white border border-t-0 border-gray-200 rounded rounded-t-none shadow-lg`}
            style={{
              top: depth === 0 ? "100%" : 0,
              left: depth === 0 ? "0" : "100%",
              minWidth: "12rem",
            }}
          >
            {items.map(({ title, link, submenu }, idx) => (
              <li
                key={title}
                className="relative"
                onMouseEnter={() => setHoveredSub(idx)}
                onMouseLeave={() => setHoveredSub(null)}
              >
                <a
                  href={link || "#"}
                  className="flex justify-between items-center px-4 py-2 hover:bg-gray-100 whitespace-nowrap"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title}
                  {submenu && (
                    <ChevronRightIcon className="h-4 w-4 ml-2 text-gray-500" />
                  )}
                </a>


                {submenu && hoveredSub === idx && (
                  <Submenu items={submenu} depth={depth + 1} />
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    );
  };

  return (
    <>
      <div className="flex flex-col fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200">
        <div className=" container">
          {/* Top Bar */}
          <div className=" text-blue border-b border-gray-100 p-1 hidden xl:flex">
            <div className="w-full flex justify-between items-center text-sm">
              <div className="flex items-center gap-6">
                <div
                  className="relative flex items-center gap-1 cursor-pointer"
                  ref={dropdownRef}
                  onMouseEnter={() => setShowLocationDropdown(true)}
                  onMouseLeave={() => setShowLocationDropdown(false)}
                >
                  {/* Trigger */}
                  <div className="flex items-center gap-1">
                    <MapPinIcon className="h-4 w-4 text-gray-700" />
                    <span className="px-1 whitespace-nowrap">{selectedLocation.name}</span>
                    <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                  </div>

                  {/* Dropdown */}
                  {showLocationDropdown && (
                    <ul
                      role="listbox"
                      className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-300 rounded shadow-md z-20
        transition-transform duration-200 ease-out opacity-100 translate-y-0"
                    >
                      {locations.map((loc) => (
                        <li
                          key={loc.name}
                          role="option"
                          tabIndex={0}
                          className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => setSelectedLocation(loc)}
                        >
                          {loc.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>


                <div className="flex items-center gap-1">
                  <PhoneIcon className="h-4 w-4 text-gray-700" />
                  <a
                    href={`tel:${selectedLocation.mobile.replace(/\s+/g, "")}`}
                    className="text-gray-700"
                  >
                    {selectedLocation.mobile}
                  </a>
                </div>

                <a
                  href="mailto:info@aussieglobe.com.au"
                  className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition cursor-pointer"
                  aria-label="Send email to Aussie Globe"
                >
                  <EnvelopeIcon className="h-4 w-4" />
                  <span>info@aussieglobe.com.au</span>
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-60 hidden md:block">
                  <span className="absolute inset-y-0 left-3 flex items-center">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
                  </span>
                  <input
                    type="search"
                    placeholder="Search"
                    className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-md text-sm"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="bg-red-200 p-1.5 rounded-lg">
                    <PhoneIcon className="h-5 w-5 text-red-800" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-blue-900 font-semibold leading-none">
                      Book a Call
                    </span>
                    <a
                      href={`tel:${selectedLocation?.phone || ""}`}
                      className="text-red font-semibold leading-none text-sm hover:underline cursor-pointer"
                    >
                      {selectedLocation?.phone || "N/A"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Header */}
          <header className="bg-white lg:mx-auto grid grid-cols-2 xl:grid-cols-3 justify-between items-center md:py-0 relative">
            {/* Left: Hamburger & Logo */}
            <div className="flex items-center gap-4 lg:gap-6">
              <Link href="/" className="flex-shrink-0">
                <div className="relative h-12 w-20 lg:h-16 lg:w-28 xl:h-20 xl:w-28">
                  <Image
                    src="/icons/logo.svg"
                    alt="Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden xl:flex gap-6 text-sm font-medium text-blue-900 justify-center flex-1 whitespace-nowrap">
              {[{ title: 'Home', link: '/', submenu: [] }, ...navItems].map(
                ({ title, link, submenu }) => (
                  <div
                    key={title}
                    className="relative"
                    onMouseEnter={() => setHoveredNav(title)}
                    onMouseLeave={() => setHoveredNav(null)}
                  >
                    {link ? (
                      <a
                        href={link}
                        className="inline-flex items-center gap-1"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {title}
                        {submenu.length > 0 && <ChevronDownIcon className="h-4 w-4" />}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 cursor-pointer">
                        {title}
                        {submenu.length > 0 && <ChevronDownIcon className="h-4 w-4" />}
                      </span>
                    )}

                    {submenu.length > 0 && hoveredNav === title && <Submenu items={submenu} />}
                  </div>
                )
              )}
            </nav>

            {/* Right: Mobile Call Us / Desktop CTA */}
            <div className="hidden xl:flex justify-end items-center">
              {/* Mobile Call Us */}
              <div className="lg:hidden flex items-center absolute right-4 top-1/2 transform -translate-y-1/2 gap-2">
                <div className="bg-red-200 p-2 rounded-lg">
                  <PhoneIcon className="h-5 w-5 text-red-800" />
                </div>
                <div className="flex flex-col">
                  <span className="text-blue-900 font-semibold leading-none text-sm">
                    Book a Call
                  </span>
                  <a
                    href={`tel:${selectedLocation.phone}`}
                    className="text-red font-semibold leading-none text-sm cursor-pointer hover:underline"
                    aria-label={`Call ${selectedLocation.phone}`}
                  >
                    {selectedLocation.phone}
                  </a>
                </div>
              </div>

              {/* Desktop CTA */}
              <div className="hidden lg:flex justify-end">
                <a
                  href="/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm max-w-[220px] inline-block text-center"
                >
                  Free Consult
                </a>
              </div>
            </div>

            <div className="flex xl:hidden justify-end items-center gap-1">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Open Search"
                className={`transition-all duration-500 ease-in-out ${mobileOpen
                  ? "translate-x-5 opacity-0 pointer-events-none"
                  : "translate-x-0 opacity-100"
                  }`}
              >
                <MagnifyingGlassIcon className="h-5 w-5 text-blue-900" />
              </button>

              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="xl:hidden p-2 text-blue-900 flex items-end justify-end"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </header>
        </div>
      </div>

      {/* Fixed dropdown overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white shadow-lg transition-all duration-500 ease-in-out overflow-hidden z-[999] ${searchOpen
          ? "max-h-screen opacity-100 translate-y-0"
          : "max-h-0 opacity-0 -translate-y-5"
          }`}
      >
        <div className=" px-section py-4 flex justify-between items-center mb-4 bg-blue-500 text-white">
          <div>
            <p className=" font-semibold ">SEARCH OUR SITE</p>
            <span>ENTER SEARCH TERM AND PRESS GO</span>
          </div>
          <div>
            <button
              onClick={() => setSearchOpen(false)}
              aria-label="Close Search"
              className={`transition-all duration-500 ease-in-out`}
            >
              <XMarkIcon className="h-8 w-8 " />
            </button>
          </div>
        </div>

        {/* Search Functionality */}
        <SearchOverlay setSearchOpen={setSearchOpen} />
      </div>

      {/* Mobile Menu */}
      {menuVisible && (
        <motion.aside
          initial={{ x: "-100%" }}
          animate={{ x: mobileMenuOpen ? 0 : "-100%" }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.3 }}
          className="fixed xl:hidden left-0 top-[3rem] bg-white shadow-lg z-50 w-full h-[calc(100vh-3rem)] overflow-auto"
        >
          <nav className="container py-section flex flex-col h-full">
            <MobileSubmenu items={navItems} />
            <div className="mt-6">
              <RedCTA
                text="Get Free Consultation"
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-sm"
              />
            </div>
          </nav>
        </motion.aside>
      )}

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;
