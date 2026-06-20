import Hero from "components/sections/Hero";
import {
  BlockSection,
  MissionVision,
  AdvisorSection,
  OurStory,
  WhatWeDo,
  BlogView,
  StepJourney,
  FAQ,
  TextSection,
} from "components";
export default function AboutUsPage() {
  return (
    <>
      <Hero
        heading="Empowering"
        heading1="Global Dreams"
        heading2="Through"
        colorText=" Education & Migration"
        description="We help students and professionals unlock life-changing opportunities in Australia with expert-led education and migration solutions. Whether you're applying for a student visa, permanent residency, or looking to study at a top university—we’re with you every step of the way."
        breadcrumb="About Us"
        statusItems={[]}
        featureList={[]}
        redCTA={{
          show: true,
          text: "Speak to an Expert",
          href: "tel:0285924713",
        }}
        outlineCTA={{
          show: true,
          text: "Explore Programs",
          href: "/#explore-programs",
        }}
        showForm={false}
        showContactToggle={true}
        image="/images/hero/about.svg"
      />
      <OurStory />
      <MissionVision />
      <BlockSection />
      <AdvisorSection />
      <StepJourney />
      <WhatWeDo />
      <div className="container">
        <TextSection
          heading="Maximize Your Opportunities with Us"
          paragraphs={[
            "Aussieglobe offers tailored consultancy solutions designed to maximize your opportunities in Australia. From professional year programs and skills assessments to English test preparation and visa strategy, we equip you with the knowledge, resources, and documentation necessary to succeed. By combining thorough research, local insights, and proven strategies, we empower you to take actionable steps confidently. Partner with us, and you’ll gain not just guidance, but a roadmap to achieving your educational and professional objectives efficiently.",
            "Our experienced consultants prioritize your unique goals and circumstances, providing transparent advice and hands-on support at every stage of your journey. Whether it’s selecting the right course, navigating complex visa processes, or preparing for professional assessments, Aussieglobe ensures you have the confidence, clarity, and tools needed to achieve long-term success in Australia.",
          ]}
          image={{
            src: "/images/consulting.png",
            alt: "Education guidance image",
          }}
        />
      </div>
      <BlogView />
      <FAQ />
    </>
  );
}
