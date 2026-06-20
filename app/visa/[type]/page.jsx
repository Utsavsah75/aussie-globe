import Hero from "components/sections/Hero";
import { SectionHeader } from "components/sections/SectionHeader";
import { ConsultationForm, FAQ, CustomCard, RedCTA, OtherVisa } from "components";
import { VisaStepSection } from "components/pages/visa/VisaStepSection";
import data from "@/data/visa.json";
import trust from "@/data/trust.json";
import * as HeroIcons from "@heroicons/react/24/outline";
import {
  BriefcaseIcon,
  CheckBadgeIcon,
  HeartIcon,
  ExclamationTriangleIcon,
  ChevronRightIcon,
  MapPinIcon,
  ChartBarIcon,
  BookOpenIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

export async function generateStaticParams() {
  return Object.keys(data).map(type => ({ type }));
}

export default async function Page({ params }) {
  const { type } = await params;
  const visaData = data[type];

  if (!visaData) {
    return <p className="p-4 text-red-600">Visa data not found for "{type}"</p>;
  }

  const { hero, knowVisa, categories, eligibility, pointTest, documents } = visaData;

  const icons = {
    MapPinIcon,
    ChartBarIcon,
    BriefcaseIcon,
    BookOpenIcon,
    ShieldCheckIcon,
    CheckBadgeIcon,
    HeartIcon,
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        breadcrumb={`Visa > ${type}`}
        heading={hero.heading}
        colorText={hero.colorText}
        description={hero.description}
        statusItems={[]}
        showContactToggle
        redCTA={{ show: true, text: "Start My Application", href: "/contact" }}
        outlineCTA={{ show: true, text: "Get Free Visa Consultation", href: "tel:0285924713" }}
        showForm={false}
        classname="items-center"
        image={hero.image}
        testimonial={hero.testimonial}
      />

      <section className="flex flex-col lg:flex-row">
        <div className="w-full lg:w-9/12 2xl:mx-section-lg px-section">
          {/* Know Your Visa */}
          <div className="lg:my-section-xl my-section-md">
            <SectionHeader
              outlinetext="Know Your Visa"
              heading={knowVisa.heading}
              subheading=""
              showIcon={false}
              className="text-start"
            />
            <p className="w-full p-3 text-gray-700">{knowVisa.description}</p>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-4">
              {knowVisa.types.map((benefit, index) => {
                const IconComponent = HeroIcons[benefit.icon];
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex items-center justify-center mt-1 w-10 h-10 rounded-md bg-blue-100/50 text-blue-500">
                      {IconComponent && <IconComponent className="w-6 h-6" />}
                    </div>
                    <div>
                      <p className="text-blue-500 font-semibold">{benefit.title}</p>
                      <p className="text-gray-500 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          {/* Categories Section */}
          <div>
            <SectionHeader heading={categories.heading} showIcon={false} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-section justify-center content-center">
              {categories.types.map((service, index) => (
                <CustomCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  subheading="Temporary Residency"
                  description={service.description}
                  button={service.button}
                  href={service.href}
                />
              ))}
            </div>
            <div className="flex justify-center">
              <RedCTA text="Get a Free Consultation" className="justify-center py-3 inline-flex" href="/contact" />
            </div>
          </div>

          {/* Eligibility Section */}
          <div className="my-section-md lg:my-section-lg">
            <SectionHeader
              outlinetext="Check Your Eligibility"
              heading="Who Can Apply?"
              subheading="To be eligible, you must meet basic requirements and points test system criteria"
              showIcon
            />
            <ul className="grid gap-6 md:grid-cols-3 mt-section lg:mt-0">
              {eligibility.map((req, index) => {
                const Icon = icons[req.icon];
                return (
                  <li
                    key={index}
                    className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex lg:flex-col lg:items-center px-6 lg:py-8 py-4 w-full gap-4"
                  >
                    <div className="flex items-center justify-center mb-4 w-10 h-10 rounded-md bg-blue-100/50 text-blue-500">
                      {Icon && <Icon className="w-6 h-6" aria-hidden="true" />}
                    </div>
                    <div className="text-left lg:text-center">
                      <h3 className="text-base xl:text-lg font-semibold text-gray-800 mb-2">{req.title}</h3>
                      <p className="text-sm xl:text-base ">{req.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Points Test Section */}
          <div className="bg-red-100 border-l-4 border-orange-500 rounded-md p-4 my-section-xl">
            <div className="flex items-start gap-2 mb-4">
              <ExclamationTriangleIcon className="w-6 h-6 text-orange-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-gray-800 font-xl">
                  Points Test System – Minimum 65 points required for eligibility
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
                  {pointTest.map((criterion, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-gray-800">{criterion.topic}</p>
                      <ul className="list-disc list-inside ml-4">
                        {criterion.subpoints.map((sub, i) => (
                          <li key={i} className=" text-sm">{sub}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <a href="/contact" className="inline-flex items-center gap-1 text-red-600 font-medium hover:underline">
              Contact Us
              <ChevronRightIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Documents Section */}
          <div className="bg-[url('/images/blue-bokeh-bg.svg')] bg-cover bg-center p-8 rounded-lg">
            <h2 className="text-white font-bold text-2xl lg:text-4xl mb-4">
              What Documents Do You Need for the Visa?
            </h2>
            <p className="text-white mb-6 text-xs md:text-base">
              Our team helps you prepare a comprehensive application with all necessary evidence to prove your genuine relationship.
            </p>
            <ul className="grid md:grid-cols-2 gap-4">
              {documents.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircleIcon width={20} className="text-green" />
                  <span className="font-thin text-white text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visa Steps */}
          <VisaStepSection />

          {/* Trust Section */}
          <div className="my-section-xl">
            <SectionHeader heading="Why Employers Trust Our Visa Services" subheading="We've helped thousands of refugee applicants through professional service, care expertise, and 98% application success." showIcon={false} />
            <ul className="grid gap-6 md:grid-cols-3 mt-section">
              {trust.map((req, index) => {
                const Icon = icons[req.icon];
                return (
                  <li
                    key={index}
                    className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex lg:flex-col lg:items-center px-6 lg:py-8 py-4 w-full gap-4"
                  >
                    <div className="flex items-center justify-center mb-4 w-10 h-10 rounded-md bg-blue-100/50 text-blue-500">
                      {Icon && <Icon className="w-6 h-6" aria-hidden="true" />}
                    </div>
                    <div className="text-left lg:text-center">
                      <h3 className="text-base xl:text-lg font-semibold text-gray-800 mb-2">{req.title}</h3>
                      <p className="text-sm xl:text-base ">{req.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <FAQ />
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-3/12 lg:pl-6 xl:mt-section-lg">
          <div className="sticky top-36">
            <div className="flex flex-col gap-4 xl:px-0 px-section">
              <ConsultationForm />
              <div className="rounded shadow-md p-4 xl:mr-12">
                <OtherVisa />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
