import {LandingPage} from 'components';
import insuranceData from '@/data/insurance.json';

export default function InsuranceLandingPage() {
  return (
    <LandingPage
      data={insuranceData}
      title="Health Insurance for Students"
      subheading="Secure your studies abroad with the right coverage."
      breadcrumbLabel="Health Insurance for Students"
      baseHref="/health-insurance-for-students"
    />
  );
}
