import React from "react";
import { Guidance } from "components";
import Hero from "components/sections/Hero";

export const ErrorMessage = ({ icon, title, description }) => {
  return (
    <>
      <Hero
        colorText={title}
        description={description}
        statusItems={[]}
        showContactToggle={true}
        redCTA={{ show: true, text: "Go Back to Homepage" }}
        outlineCTA={{ show: true, text: "Contact Support" }}
        showForm={false}
        image={icon}
        classname="items-center"
      />
      <Guidance />
    </>
  );
};