import { LandingPage } from "components";
import englishCoursesData from "@/data/englishCourses.json";

export default function EnglishCoachingPage() {
  return (
    <LandingPage
      data={englishCoursesData}
      dataKey="englishCoursesData"
      title="English Coaching & Courses"
      subheading="Discover all our English courses, exam preparation programs, and expert guidance."
      breadcrumbLabel="English Coaching"
      baseHref="/english-coaching"
    />
  );
}
