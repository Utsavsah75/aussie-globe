"use client";

import Image from "next/image";
import { useState } from "react";
import {
  PhoneIcon,
  MapPinIcon,
  EnvelopeIcon,
  ChevronRightIcon,
  BuildingOffice2Icon,
  ClockIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import data from "@/data/data.json";
import Hero from "components/sections/Hero";
import { StepJourney, FAQ } from "components";
import { SectionHeader } from "components/sections/SectionHeader";
import Link from "next/link";

const OfficeCard = ({ city, address, phoneNumbers, email, img }) => {
  return (
    <div
      className="
        bg-white 
        px-6 py-4 
        rounded-xl shadow-sm 
        flex flex-col justify-between h-full
        lg:px-6 lg:py-5 
        max-w-full lg:max-w-sm
      "
    >
      <div>
        <div className="flex items-center gap-2">
          <Image
            src={img}
            alt={`${city} flag`}
            width={20}
            height={20}
            className="rounded-sm"
          />
          <p className="text-lg font-bold text-blue">{city}</p>
        </div>
        <div className="flex items-start gap-2 mt-2">
          <div className="flex-shrink-0 xl:w-6 xl:h-6 text-gray-500">
            <MapPinIcon className="mt-1 w-5 h-5" />
          </div>
          <p className="text-sm lg:text-sm xl:text-base text-gray-700">
            {address}
          </p>
        </div>

        <div className="flex items-start gap-2 mt-2">
          <div className="flex-shrink-0 xl:w-6 xl:h-6 text-gray-500">
            <PhoneIcon className="mt-1 w-5 h-5" />
          </div>
          <span className="text-sm lg:text-sm xl:text-base text-gray-700">
            {phoneNumbers.join(" / ")}
          </span>
        </div>

        <div className="flex items-start gap-2 mt-2">
          <div className="flex-shrink-0 xl:w-6 xl:h-6 text-gray-500">
            <EnvelopeIcon className="mt-1 w-5 h-5" />
          </div>
          <span className="text-sm lg:text-sm xl:text-base text-gray-700">
            {email}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href={`tel:${phoneNumbers[0].replace(/\s+/g, "")}`}
          className="flex items-center gap-2 text-red-600 font-medium hover:underline focus:outline-none"
        >
          Call This Location
          <ChevronRightIcon className="w-5 h-5 text-red-600" />
        </Link>
      </div>
    </div>
  );
};

const LocationInfoCard = () => {
  const [selectedCity, setSelectedCity] = useState("sydney");

  const cityData = {
    sydney: {
      location: "Level 2, 123 George Street, Sydney NSW 2000",
      phone: "+61 2 1234 5678",
      email: "info@aussieglobe.com.au",
      coords: "-33.8688+151.2093",
    },
    rockdale: {
      location: "Suite 1, 45 Rockdale Road, Rockdale NSW 2216",
      phone: "+61 2 8765 4321",
      email: "rockdale@aussieglobe.com.au",
      coords: "-33.9529076+151.1343691",
    },
    canberra: {
      location: "9 / 7 Beissel Street, Belconnen, ACT 2617, Australia",
      phone: "(02) 6156 2625 / 0402 290 760",
      email: "info@aussieglobe.com.au",
      coords: "-35.2381+149.0701",
    },
    Ktm: {
      location:
        "Mid Baneshwor, Kathmandu (Near Global College of Management), Nepal",
      phone: "+977-1-4490101 / 98510 89751",
      email: "info@aussieglobe.com.au",
      coords: "27.7152+85.3240",
    },
  };

  const cityKeys = Object.keys(cityData);
  const city = cityData[selectedCity];

  return (
    <div className="relative w-full h-[80vh] rounded-xl overflow-hidden">
      <iframe
        src={`https://maps.google.com/maps?&z=14&t=m&q=loc:${city.coords}&output=embed`}
        title={`${
          selectedCity.charAt(0).toUpperCase() + selectedCity.slice(1)
        } Map`}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full border-0 rounded-xl"
      />

      <div
        className="
          absolute 
            top-4 left-4 
            sm:top-10 sm:left-10 
            lg:top-10 lg:left-10
            bg-white 
            shadow-xl 
            rounded 
            p-4 sm:p-6 
            space-y-4 
            z-10
            w-auto
            max-w-xs sm:max-w-sm lg:max-w-md
          "
      >
        <div className="flex items-center gap-2 font-semibold text-lg text-blue">
          <BuildingOffice2Icon className="w-6 h-6 text-blue" />
          <span>Aussieglobe Education & Migration</span>
        </div>

        <div className="flex flex-wrap mt-2">
          {cityKeys.map((cityKey, index) => (
            <button
              key={cityKey}
              onClick={() => setSelectedCity(cityKey)}
              className={`px-2 py-1 text-sm border focus:outline-none transition ${
                selectedCity === cityKey
                  ? "bg-yellow-600 text-white border-yellow-600"
                  : "bg-white text-yellow-700 border-yellow-600 hover:bg-gray-100"
              } ${
                index === 0
                  ? "rounded-l-lg"
                  : index === cityKeys.length - 1
                  ? "rounded-r-lg"
                  : "rounded-none"
              }`}
            >
              {cityKey.charAt(0).toUpperCase() + cityKey.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-2 text-sm text-gray-800 break-words">
          <div className="flex items-start gap-2">
            <MapPinIcon className="w-5 h-5  mt-1" />
            <span>{city.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <PhoneIcon className="w-5 h-5 " />
            <span>{city.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <EnvelopeIcon className="w-5 h-5 " />
            <span>{city.email}</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="font-semibold mb-2">Working Hours</div>
          <ul className="text-sm space-y-1 text-gray-800">
            <li className="flex items-center gap-2">
              <ClockIcon className="w-4 h-4 " />
              Monday to Friday: 9:00 AM – 5:30 PM
            </li>
            <li className="flex items-center gap-2">
              <ClockIcon className="w-4 h-4 " />
              Saturday: 10:00 AM – 2:00 PM
            </li>
            <li className="flex items-center gap-2">
              <LockClosedIcon className="w-4 h-4 " />
              Sunday: Closed
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default function Homepage() {
  const { offices, steps } = data;

  return (
    <div>
      <Hero
        heading="Talk to Trusted Experts"
        heading2="in"
        colorText=" Education & Migration"
        description="Whether you're planning to study in Australia, apply for a skilled visa, or need guidance on test preparation — we're here to help. Reach out to our expert team for fast, reliable, and personalized support."
        breadcrumb="Contact Us"
        statusItems={[]}
        featureList={[
          "Registered MARA Agents providing professional advice",
          "Transparent and Ethical Consultancy Practices",
          "Global Client Base with Proven Success Record",
        ]}
        showContactToggle={true}
        redCTA={{
          show: true,
          text: "Call Our Experts Today",
          href: "tel:0449904827",
        }}
        outlineCTA={{
          show: true,
          text: "Why Choose Us?",
          href: "/about-us",
        }}
        showForm={true}
      />

      <div id="location" className="py-section bg-blue-300 bg-opacity-40">
        <SectionHeader heading="Our Office Locations" subheading="" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 container py-section">
          {offices.map((office, idx) => (
            <OfficeCard key={idx} {...office} />
          ))}
        </div>
      </div>

      <LocationInfoCard />

      <StepJourney />
      <FAQ />
    </div>
  );
}
