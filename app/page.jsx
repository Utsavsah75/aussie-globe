"use client";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

import {
  RedCTA,
  BlueCTA,
  ConsultationForm,
  Guidance,
  TestimonialList,
  VideoTestimonial,
  BlogView,
  FAQ,
  StepJourney,
  WhatWeDo,
  TextSection,
} from "components";

import { SectionHeader } from "components/sections/SectionHeader";
import Hero from "components/sections/Hero";
import data from "data/data.json";

import { TrophyIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

export default function HomePage() {
  const { featureList, benefits } = data;
  return (
    <>
      <Hero
        heading="Start Your"
        heading1="Global Study & Work"
        heading2="Adventure"
        colorText=" Today"
        description="From Course Selection to Visa Approval—We’re With You Every Step"
        statusItems={[
          { Icon: TrophyIcon, label: "MARA Certified" },
          { Icon: GlobeAltIcon, label: "Global Partner" },
        ]}
        featureList={[
          "Personalized Study & Work Pathways",
          "Expert Guidance on Visas & Scholarships",
          "Access to Global Job & Internship Opportunities",
        ]}
        redCTA={{
          show: true,
          text: "Visit Us to Start Your Journey",
          href: "/contact",
        }}
        outlineCTA={{ show: true, text: "Why Choose Us?", href: "/about-us" }}
        showForm={true}
        showContactToggle={true}
        BreadcrumbsComponent={null}
      />

      <TestimonialList />

      <WhatWeDo />

      <div id="explore-programs">
        <Guidance />
      </div>

      <div className="bg-gray-100 bg-opacity-50 rounded-lg shadow-sm my-section xl:my-section-md">
        <div className=" container">
          <TextSection
            heading="From Application to Arrival, We Guide You"
            paragraphs={[
              "Starting your journey to study or migrate abroad can feel overwhelming. That is where we step in, helping you navigate every detail with clarity and confidence. Whether you are choosing the right course, preparing for English or entrance tests, or understanding visa requirements, our team of registered migration agents and education experts works with you to map the best pathway for your goals.",
              "We go beyond paperwork. From arranging accommodation to offering settlement guidance, we make sure your transition is smooth and stress free. Every plan we create is tailored to your aspirations, so you can focus on learning and growing without worrying about logistics.",
              "Your journey is unique and so is our support. With Aussieglobe, you gain a partner who will guide you at every decision point, answer your questions honestly, and ensure that nothing is left to chance. Connect with us today, call, email, or submit a query, and let us start planning your successful study and migration experience together.",
            ]}
            image={{
              src: "/images/img 2.png",
              alt: "Education guidance image",
            }}
          />
        </div>
      </div>

      <div className=" py-section xl:py-section-md container">
        <SectionHeader
          outlinetext="Proven Success & Expert Support"
          heading="Why Students Choose Us"
          subheading="From application to approval, we help students achieve their study and visa goals with personalised plans and responsive support"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white px-6 py-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center flex flex-col items-center justify-center"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="w-12 h-12 mb-4"
              />

              <h3 className="text-base xl:text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>

              <p className="text-sm xl:text-base ">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="md:flex justify-center pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <RedCTA text="Start Your Visa Application Today" href="/contact" />
            <BlueCTA text="Get in Touch with Us" href="tel:0285924713" className=" !w-full sm:!w-max" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue to-blue-500 text-white py-section my-section xl:my-section-md">
        <div className=" container flex flex-col md:flex-row gap-8 justify-between 2xl:gap-12 ">
          {/* Left content */}
          <div className="w-full 2xl:w-2/3 space-y-4">
            <h3 className="font-bold text-xl md:text-2xl lg:text-3xl xl:text-4xl">
              Get Expert Guidance for Your Australian Study Journey
            </h3>
            <p className="text-sm md:text-base lg:text-lg max-w-lg">
              Practical advice on courses, universities, scholarships, and
              visas.
            </p>
            <ul className="space-y-3 pt-4 md:pt-6">
              {featureList.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-green" />
                  <span className="font-thin text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right content / form */}
          <div className="w-full flex justify-end 2xl:w-1/2 mr-auto">
            <ConsultationForm
              fields={["fullName", "email", "phone", "interest", "submit"]}
            />
          </div>
        </div>
      </div>

      <StepJourney />
      <VideoTestimonial className="py-section xl:py-section-md" />
      <BlogView />
      <FAQ />
    </>
  );
}
