'use client';
import { LandingPage } from 'components';
import scholarshipsData from '@/data/scholarships.json';

export default function ScholarshipsLandingPage() {
  return (
    <LandingPage
      data={scholarshipsData}
      title="Scholarships for Students"
      subheading="Explore available scholarships and funding opportunities for international students."
      breadcrumbLabel="Scholarships"
      baseHref="/scholarships"
    />
  );
}
