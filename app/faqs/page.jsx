import { LandingPage } from "components";
import faqData from "@/data/faqs.json";

export default function FAQLandingPage() {
  return (
    <LandingPage
      data={faqData}
      title="Frequently Asked Questions"
      subheading="Find answers to all common questions about studying abroad and our services."
      breadcrumbLabel="FAQ"
      baseHref="/faqs"
      isFaqPage={true}
    />
  );
}
