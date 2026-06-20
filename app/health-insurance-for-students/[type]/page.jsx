import Hero from 'components/sections/Hero';
import { FAQ } from 'components';
import insuranceDataRaw from '@/data/insurance.json';
import Image from 'next/image';

const insuranceData = insuranceDataRaw;

export async function generateStaticParams() {
  return Object.keys(insuranceData).map((type) => ({ type }));
}

const SectionWithImage = ({ section, isEven }) => (
  <div className={`flex flex-col md:flex-row items-stretch my-16 gap-6 md:gap-8 ${!isEven ? 'md:flex-row-reverse' : ''}`}>
    {section.image && (
      <div className="md:w-1/3 w-full flex justify-center items-start">
        <Image
          src={section.image}
          alt={section.title}
          width={400}
          height={500}
          className="rounded-lg shadow-lg object-contain max-h-[500px]"
        />
      </div>
    )}
    <div className="md:w-2/3 w-full p-4 flex flex-col justify-start gap-4">
      <h2 className="text-2xl md:text-3xl font-semibold text-blue">{section.title}</h2>
      {section.content.map((para, idx) => (
        <p key={idx} className="text-gray-700 leading-relaxed">{para}</p>
      ))}
      {section.subsections?.map((sub, idx) => (
        <div key={idx} className="mt-4">
          <h3 className="text-xl font-medium mb-2 text-blue">{sub.subtitle}</h3>
          {sub.content.map((para, pIdx) => (
            <p key={pIdx} className="text-gray-700 leading-relaxed">{para}</p>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default function InsurancePage({ params }) {
  const { type } = params;
  const pageData = insuranceData[type];

  if (!pageData)
    return <div className="text-center py-20">Insurance information not found.</div>;

  const overviewSections = pageData.sections.filter((s) => s.title === 'Overview');
  const howToApplySections = pageData.sections.filter((s) => s.title === 'How to Apply');
  const otherSections = pageData.sections.filter((s) => s.title !== 'Overview' && s.title !== 'How to Apply');

  const breadcrumb = pageData.hero.breadcrumb.map((item) => ({
  label: item.label,
  href: item.href, 
}));

  return (
    <div>
      <Hero
        breadcrumb={breadcrumb}
        heading={pageData.hero.heading}
        colorText={pageData.hero.colorText}
        description={pageData.hero.description}
        statusItems={[]}
        showContactToggle
        redCTA={{ show: true, text: 'Start My Application', href: '/contact#location' }}
        outlineCTA={{ show: true, text: 'Get Free Consultation', href: '/contact' }}
        showForm={false}
        classname="items-center"
        image={pageData.hero.image}
      />

      <section className="flex flex-col lg:flex-row">
        <div className="w-full container mx-auto">
          {overviewSections.map((section, idx) => (
            <div key={idx} className="my-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue">{section.title}</h2>
              {section.content.map((para, pIdx) => (
                <p key={pIdx} className="text-gray-700 leading-relaxed mb-2">{para}</p>
              ))}
            </div>
          ))}

          {otherSections.map((section, idx) => (
            <SectionWithImage key={idx} section={section} isEven={idx % 2 === 0} />
          ))}

          {howToApplySections.map((section, idx) => (
            <div key={idx} className="my-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue">{section.title}</h2>
              {section.content.map((para, pIdx) => (
                <p key={pIdx} className="text-gray-700 leading-relaxed mb-2">{para}</p>
              ))}
            </div>
          ))}

          <FAQ />
        </div>
      </section>
    </div>
  );
}
