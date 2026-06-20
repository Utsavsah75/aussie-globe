import dynamic from "next/dynamic";
import Hero from "components/sections/Hero";
import { SectionHeader } from "components/sections/SectionHeader";
import {
  ConsultationForm,
  RedCTA,
  BlueCTA,
  CustomCard,
  TextSection,
} from "components";
import data from "@/data/services.json";
import * as HeroIcons from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import ClientSections from "./ClientSections";

export async function generateStaticParams() {
  return Object.keys(data.servicesData).map((type) => ({ type }));
}

export default function ServicePage({ params }) {
  const { type } = params;
  const serviceData = data.servicesData[type];

  if (!serviceData) return <p>Service not found</p>;

  const getIcon = (iconName) => (iconName ? HeroIcons[iconName] : null);

  return (
    <div>
      <Hero
        breadcrumb={serviceData.hero.breadcrumb}
        heading={serviceData.hero.heading}
        colorText={serviceData.hero.colorText}
        description={serviceData.hero.description}
        statusItems={[]}
        showContactToggle
        redCTA={{
          show: true,
          text: "Start My Application",
          href: "/contact#location",
        }}
        outlineCTA={{
          show: true,
          text: "Get Free Consultation",
          href: "/contact",
        }}
        showForm={false}
        classname="items-center"
        image={serviceData.hero.image}
        testimonial={serviceData.hero.testimonial}
      />

      <section className="flex flex-col lg:flex-row">
        <div className="w-full">
          <div className=" container py-section xl:py-section-md">
            <SectionHeader
              outlinetext="Know Your Service"
              heading={serviceData.knowService.heading}
              showIcon={false}
              className="text-start"
            />
            <p className="w-full text-gray-700 text-justify py-2">
              {serviceData.knowService.description}
            </p>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-4">
              {serviceData.knowService.types.map((item, idx) => {
                const Icon = getIcon(item.icon);
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex items-center justify-center mt-1 w-10 h-10 px-2 rounded-md bg-blue-100/50 text-blue-500">
                      {Icon && <Icon className="w-6 h-6" />}
                    </div>
                    <div>
                      <p className="text-blue-500 font-semibold">
                        {item.title}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          <div className="container">
            <TextSection
              heading="Study Abroad With Confidence"
              paragraphs={[
                "Our team of experienced education advisors works closely with you to identify the study path that aligns with your passions and career goals. We ensure you have a clear understanding of course structures, campus options, and career outcomes before making a decision.",
                "With years of experience helping students from around the world, we provide insights into course selection, scholarship opportunities, and lifestyle considerations, giving you confidence and clarity at every step. We also guide you through application procedures, visa requirements, and financial planning, ensuring a seamless transition to your chosen study destination. Our advisors offer personalized strategies to maximize academic success and career prospects, while keeping you informed about emerging trends in education and industry pathways. We help you evaluate potential universities and programs based on quality, accreditation, and career relevance, and provide ongoing support throughout your studies to address any challenges that arise. By combining practical advice with a student-centric approach, we empower you to make informed decisions that align with both your academic ambitions and long-term professional goals.",
              ]}
              image={{
                src: "/images/personalized-guidance.jpg",
                alt: "Education guidance image",
              }}
            />
          </div>

          <div className=" container py-section xl:py-section-md">
            <SectionHeader
              heading="Key Benefits"
              subheading="Our specialized services are designed to address the unique challenges you face."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceData.benefit.types.map((item, idx) => (
                <CustomCard
                  key={idx}
                  hero_icon={item.icon}
                  title={item.title}
                  description={item.description}
                  list={item.list}
                  button={item.button}
                  href={item.href}
                />
              ))}
            </div>
            <div className=" mt-8 flex justify-center ">
              <RedCTA
                text="Get a Free Consultation"
                className=" lg:w-max "
                href="/contact"
              />
            </div>
          </div>

          <div className="container">
            <TextSection
              stacked
              heading="Achieve Your Dreams with Us"
              paragraphs={[
 "We provide personalized guidance for every stage of your international education journey. From choosing the right courses and universities to understanding campus life and cultural environments, we ensure you make informed decisions that align with your academic goals and career aspirations.",
  
  "Our experienced advisors have strong connections with top universities, colleges, and scholarship providers worldwide. We help you with applications, scholarship strategies, visa procedures, and pre-departure preparations, making your transition abroad smooth and stress-free. Beyond admissions, we support your ongoing growth—offering advice on course selection, internships, networking, and career planning. By partnering with us, you gain a mentor dedicated to your success, preparing you not just for university, but for a thriving global career."
]}

            />
          </div>

          <div className=" bg-gradient-to-t from-blue-500/50 to-transparent my-section xl:my-section-md py-section">
            <div className="container">
              <SectionHeader heading="Support & Compliance" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-section justify-center content-center">
                {serviceData.support.map((item, idx) => (
                  <CustomCard
                    key={idx}
                    hero_icon={item.icon}
                    title={item.title}
                    description={item.description}
                    hideChevron
                  />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-section">
                <RedCTA
                  text="Get a Free Consultation"
                  className="justify-center py-3 w-full sm:w-auto inline-flex"
                  href="/contact"
                />
                <BlueCTA
                  text="Contact Us"
                  className="justify-center py-3 w-full sm:w-auto inline-flex"
                  href="/contact#location"
                />
              </div>
            </div>
          </div>

          <div className="container">
            <TextSection
              onlyText
              listTitle="How We Support Students Every Step of the Way"
              paragraphs={[
                "We provide comprehensive support so students can make informed choices and achieve success abroad. Our approach is tailored to individual needs and covers academic, financial, and logistical aspects.",
              ]}
              listItems={[
                "One-on-one consultation with experienced advisors",
                "Personalized course and university recommendations",
                "Scholarship and funding guidance",
                "Visa and immigration assistance",
                "Ongoing support throughout your study journey",
                "Access to alumni networks and mentorship opportunities",
              ]}
            />
          </div>

          <div className="container">
            <div className="bg-[url('/images/blue-bokeh-bg.svg')] bg-cover bg-center rounded-lg p-section">
              <h2 className="text-white font-bold text-2xl lg:text-4xl mb-4">
                {serviceData.documents.heading}
              </h2>
              <p className="text-white mb-6 text-xs md:text-base">
                {serviceData.documents.description}
              </p>
              <ul className="grid md:grid-cols-2 gap-4">
                {serviceData.documents.list.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircleIcon width={20} className="text-green" />
                    <span className="font-thin text-white text-sm md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ClientSections steps={serviceData.steps} />
        </div>
      </section>
    </div>
  );
}
