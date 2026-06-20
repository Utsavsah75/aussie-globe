import React from "react";
import Hero from "components/sections/Hero";
import { ResourcesBlock, ExpertStories } from "components";
import { Courses, FAQ } from "components";
import { SectionHeader } from "components/sections/SectionHeader";

export default function Page() {
  return (
    <>
      <Hero
        heading="Your Ultimate Guide to Studying & Migrating Abroad"
        heading2=""
        colorText=""
        description="Explore expert advice, step-by-step guides, and the latest updates to help you study, work, or settle in Australia"
        breadcrumb="Blogs"
        statusItems={[]}
        featureList={[]}
        redCTA={{ show: true, text: "Get a Free Consultation", href:'/contact' }}
        outlineCTA={{ show: true, text: "Explore Latest Blog", href:'/resources#blog' }}
        image="/images/hero/tax-accounting.svg"
        showForm={false}
        showContactToggle={true}
      />
      <ResourcesBlock />
      <div>
        <SectionHeader
          outlinetext=""
          heading="Our Courses"
          subheading="Find everything you need to know about studying abroad, migration pathways, visas, and career opportunities."
          showIcon={false}
          className=""
        />
      </div>
      <FAQ />
    </>
  );
}
