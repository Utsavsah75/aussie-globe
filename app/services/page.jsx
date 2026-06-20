import { LandingPage } from 'components';
import servicesData from '@/data/services.json';

export default function ServicesPage() {
  return (
    <LandingPage
      data={servicesData.servicesData} 
      title="Explore All Services"
      subheading="Click a service to learn more about our expert guidance and offerings."
      breadcrumbLabel="Services"
      baseHref="/services"
    />
  );
}
