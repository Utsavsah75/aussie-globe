"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import data from "data/data.json";

import {
  IoCallOutline,
  IoMailOutline,
  IoPaperPlaneOutline,
} from "react-icons/io5";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaGoogle,
} from "react-icons/fa";
import { AiOutlineDown } from "react-icons/ai";

import { RedCTA, OutlineCTA } from "components";
import React from "react";

export default function Footer() {
  const { footerSections } = data;
  const socialLinks = [
    {
      icon: FaFacebookF,
      url: "https://www.facebook.com/AussieglobeEducationandMigration#",
      hover: " text-blue hover:bg-[#1877F2] hover:text-white",
    },
    {
      icon: FaGoogle,
      url: "https://maps.app.goo.gl/JDKojFHZBU4rxLvg8",
      hover:
        " text-blue hover:bg-gradient-to-r hover:from-[#4285F4] hover:via-[#34A853] hover:to-[#FBBC05] hover:text-white",
    },
    // {
    //   icon: FaLinkedinIn,
    //   url: "https://linkedin.com",
    //   hover: "hover:bg-[#0077B5] hover:text-white",
    // },
    {
      icon: FaTiktok,
      url: "https://www.tiktok.com/@aussieglobe_city",
      hover: "hover:bg-black hover:text-white",
    },
  ];

  const officeLocations = Object.fromEntries(
    data.offices.map((office) => [office.city, office])
  );

  const locationKeys = Object.keys(officeLocations);
  const [selected, setSelected] = useState(locationKeys[0]);

  const { address, phoneNumbers, email } = officeLocations[selected];
  const [openSection, setOpenSection] = React.useState(null);
  const { topSection, bottomBanner } = data.whatWeDo;

  const toggleSection = (key: string) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="text-blue-900 w-full">
      {/* === CTA Section === */}
      <div className=" py-section bg-gradient-to-b from-blue to-blue-500 text-white">
        <div className=" container mx-auto flex flex-col lg:flex-row items-center gap-6 text-center lg:text-left">
          {/* Text Block */}
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold leading-snug">
              Unlock Your Future with Our Fast & Trusted Processing
            </h2>
            <p className="text-sm sm:text-base opacity-85 mt-2 max-w-lg mx-auto lg:mx-0">
              Get expert guidance for admissions, visas, and career
              success—hassle-free!
            </p>
          </div>

          {/* CTA Block */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto lg:w-auto lg:flex-shrink-0">
            <RedCTA
              text="Get a Free Consultation"
              className="w-full sm:w-auto justify-center py-2 px-4 text-sm sm:text-base"
              href="/contact"
            />
            <OutlineCTA
              text="Talk to Our Experts!"
              className="w-full sm:w-auto justify-center py-2 px-4 text-sm sm:text-base"
              href="tel:0285924713"
            />
          </div>
        </div>
      </div>

      {/* === Footer Content === */}
      <div className="bg-white border-t pt-16 pb-10">
        <div className=" container mx-auto ">
          {/* TOP SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-4">
            {/* LEFT LOGO + TEXT */}
            <div>
              <Image
                src="/icons/logo.svg"
                width={150}
                height={80}
                alt="APG Logo"
                style={{ width: "auto", height: "auto" }}
                className="max-w-full h-auto"
              />
              <p className="text-gray-600 leading-relaxed">
                Trusted experts in education & migration, helping students and
                professionals achieve their Australian dream with fast,
                reliable, and hassle-free solutions. <br />
                <b className=" text-blue">
                  MARN: 1792129, 1805758 | ABN: 30 610 020 534
                </b>
              </p>
            </div>

            {/* MIDDLE - OFFICE SELECTOR */}
            <div className="bg-white shadow-sm rounded-xl p-6 border">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50
               focus:bg-white focus:border-blue hover:border-gray-400
               transition appearance-none outline-none mb-2 text-gray font-semibold"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg fill='gray' height='18' viewBox='0 0 24 24' width='18' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 14px center",
                }}
              >
                {locationKeys.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <p className="text-gray font-semibold mb-3">{address}</p>

              <div className="flex items-center space-x-2 text-gray font-semibold">
                <IoCallOutline size={20} className="text-blue" />
                <span>
                  {phoneNumbers.map((num, i) => (
                    <a key={i} href={`tel:${num}`}>
                      {num}
                      {i < phoneNumbers.length - 1 ? ", " : ""}
                    </a>
                  ))}
                </span>
              </div>

              <div className="flex items-center space-x-2 mt-2 text-gray font-medium">
                <IoMailOutline size={20} className="text-blue" />
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>

            {/* RIGHT - GET IN TOUCH */}
            <div>
              <h3 className="text-xl font-semibold text-blue mb-3">
                Get in Touch
              </h3>
              <p className="text-gray mb-4">
                Get in touch with us and a member of our team will be happy to
                assist you.
              </p>

              {/* SOCIAL ICONS */}
              <div className="flex space-x-4 mt-4">
                {socialLinks.map(({ icon: Icon, url, hover }, index) => (
                  <Link
                    key={index}
                    href={url}
                    target="_blank"
                    className={`p-3 border rounded-full transition ${hover}`}
                  >
                    <Icon size={18} className="" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="border-t my-10"></div>

          {/* BOTTOM GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6 gap-4">

            {/* ABOUT APG - always open initially */}
            <div>
              <button
                onClick={() => toggleSection("about")}
                className="w-full flex items-center justify-between md:cursor-default"
              >
                <h3 className="font-semibold text-sm sm:text-base md:text-xl text-blue mb-2 md:mb-4">
                  About AussieGlobe
                </h3>
                <AiOutlineDown
                  className={`w-5 h-5 md:hidden transition-transform duration-300 ${openSection === "about" ? "rotate-180" : "rotate-0"
                    }`}
                />
              </button>

              <ul
                className={`space-y-2 text-sm md:text-base text-gray ${openSection === "about" ? "block" : "hidden"
                  } md:block`}
              >
                <li>
                  <Link href="/about" target="_blank" className="hover:text-red transition">
                    Who We Are
                  </Link>
                </li>
                <li>
                  <Link href="/contact" target="_blank" className="hover:text-red transition">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <button
                onClick={() => toggleSection("services")}
                className="w-full flex items-center justify-between md:cursor-default"
              >
                <h3 className="font-semibold text-sm sm:text-base md:text-xl text-blue mb-2 md:mb-4">
                  Services
                </h3>
                <AiOutlineDown
                  className={`w-5 h-5 md:hidden transition-transform duration-300 ${openSection === "services" ? "rotate-180" : "rotate-0"
                    }`}
                />
              </button>

              <ul
                className={`space-y-2 text-sm md:text-base text-gray ${openSection === "services" ? "block" : "hidden"
                  } md:block`}
              >
                <li>
                  <Link
                    href="/services/international-education-counselling"
                    target="_blank"
                    className="hover:text-red transition"
                  >
                    International Education Counselling
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/student-accommodation"
                    target="_blank"
                    className="hover:text-red transition"
                  >
                    Student Accommodation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/student-visa-guidance"
                    target="_blank"
                    className="hover:text-red transition"
                  >
                    Student Visa Guidance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/university-scholarships-guidance"
                    target="_blank"
                    className="hover:text-red transition"
                  >
                    University Scholarships Guidance
                  </Link>
                </li>
              </ul>
            </div>

            {/* STUDY ABROAD */}
            <div>
              <button
                onClick={() => toggleSection("study")}
                className="w-full flex items-center justify-between md:cursor-default"
              >
                <h3 className="font-semibold text-sm sm:text-base md:text-xl text-blue mb-2 md:mb-4">
                  Study Abroad
                </h3>
                <AiOutlineDown
                  className={`w-5 h-5 md:hidden transition-transform duration-300 ${openSection === "study" ? "rotate-180" : "rotate-0"
                    }`}
                />
              </button>

              <ul
                className={`space-y-2 text-sm md:text-base text-gray ${openSection === "study" ? "block" : "hidden"
                  } md:block`}
              >
                <li>
                  <Link href="/study-abroad/study-in-australia" target="_blank" className="hover:text-red transition">
                    Study in Australia
                  </Link>
                </li>
                <li>
                  <Link href="/study-abroad/study-in-canada" target="_blank" className="hover:text-red transition">
                    Study in Canada
                  </Link>
                </li>
                <li>
                  <Link href="/study-abroad/study-in-uk" target="_blank" className="hover:text-red transition">
                    Study in UK
                  </Link>
                </li>
                <li>
                  <Link href="/study-abroad/study-in-usa" target="_blank" className="hover:text-red transition">
                    Study in USA
                  </Link>
                </li>
              </ul>
            </div>

            {/* CERTIFICATIONS (always visible) */}
            <div className="md:col-span-3 xl:col-span-2 2xl:col-span-3">
              <h3 className="font-semibold text-sm sm:text-base md:text-xl text-blue mb-4">
                Certifications & Accreditations
              </h3>

              <div className="flex flex-wrap gap-4">
                {bottomBanner.certifications.map((cert, idx) => (
                  <img
                    key={idx}
                    src={cert.src}
                    alt={cert.alt}
                    className="h-14 md:h-20 2xl:h-24 object-contain"
                  />
                ))}
              </div>
            </div>

          </div>


        </div>
      </div>

      {/* === Acknowledgment Section === */}
      <div className="border-b border-gray-200 container">
        <div className="max-w-screen-2xl mx-auto pb-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 text-xs sm:text-sm ">
            {/* Left: Acknowledgment */}
            {/* Added 'w-full md:w-auto' to ensure it takes space, and removed max-w limit */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex shrink-0 gap-1">
                <Image
                  src="/icons/Torres.svg"
                  alt="Flag"
                  width={24}
                  height={16}
                  className="h-4 w-auto object-contain"
                />
                <Image
                  src="/icons/aboriginal.svg"
                  alt="Flag"
                  width={24}
                  height={16}
                  className="h-4 w-auto object-contain"
                />
              </div>
              {/* Added 'md:whitespace-nowrap' to stop breaking on desktop */}
              <p className="text-xs text-gray  leading-tight">
                Aussieglobe Education and Migration acknowledges the Traditional
                Custodians and their Elders, past and present, and their
                enduring culture.
              </p>
            </div>

            {/* Right: Market Agency */}
            <div className="flex items-center gap-2 shrink-0 self-start md:self-auto whitespace-nowrap">
              <p className="font-semibold text-gray-900 text-xs">
                Digital Marketing Agency:
              </p>
              <a
                href="https://tekgro.com.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                <Image
                  src="/icons/tekgro.svg"
                  alt="TekGro"
                  width={80}
                  height={26}
                  className="h-6 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* === Bottom Bar === */}
      <div className="border-t py-3 container  sm:text-sm text-gray-500">
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 ">
          <p className="text-left sm:text-right text-xs">
            All Rights Reserved &copy; {new Date().getFullYear()} Aussieglobe
            Education and Migration
          </p>
          <p className="flex flex-wrap items-center gap-1 text-gray text-xs">
            <Link href="/terms-and-condition" target="_blank" className="text-blue hover:text-red">
              Terms & Conditions
            </Link>{" "}
            <span className="text-blue">|</span>{" "}
            <Link href="/privacy-policy" target="_blank" className="text-blue hover:text-red  ">
              Privacy Policy
            </Link>
            <span className="text-blue">|</span>{" "}
            <Link href="/disclaimer" target="_blank" className="text-blue hover:text-red ">
              Disclaimer
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
