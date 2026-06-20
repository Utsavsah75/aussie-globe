import { LandingPage } from "components";
import studyData from "@/data/studyAbroad.json";

export default function StudyAbroadPage() {
  return (
    <LandingPage
      data={studyData}
      title="Study Abroad Opportunities"
      subheading="Explore programs, scholarships, and guidance to achieve your study abroad goals."
      breadcrumbLabel="Study Abroad"
      baseHref="/study-abroad"
    />
  );
}
