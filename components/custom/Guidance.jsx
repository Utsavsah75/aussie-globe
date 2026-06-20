"use client";

import React from "react";
import data from "data/data.json";
import { SectionHeader } from "components/sections/SectionHeader";
import { CustomCard } from "components/";

export const Guidance = () => {
  const { services } = data;
  return (
    <section className=" container py-section xl:py-section-md">
      {" "}
      <SectionHeader
        outlinetext="Leading Australian Education Consultants"
        heading="Complete Study and Migration Assistance"
        subheading="From university admissions to visa assistance and beyond, Aussieglobe offers expert guidance at every step of your education and migration process."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center content-center py-section">
        {services.map((service, index) => (
          <CustomCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            list={service.list}
            button={service.button}
            href={service.href}
            responsiveCollapse
          />
        ))}
      </div>
    </section>
  );
};
