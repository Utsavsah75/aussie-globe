'use client';

import { VideoTestimonial, FAQ } from "components";
import { VisaStepSection } from 'components/pages/visa/VisaStepSection';

export default function ClientSections({ steps }) {
  return (
    <>
      <VisaStepSection steps={steps} />
      <VideoTestimonial />
      <FAQ />
    </>
  );
}
