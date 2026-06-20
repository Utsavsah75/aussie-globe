// /data/searchIndex.js
import studyData from "./studyAbroad.json";
import scholarshipsData from "./scholarships.json";

const pages = [];

// Study Abroad pages
Object.keys(studyData).forEach(slug => {
  const page = studyData[slug];
  const content = page.sections
    .map(sec => [
      sec.title,
      ...(sec.content || []),
      ...(sec.subsections?.flatMap(sub => sub.content) || [])
    ])
    .flat()
    .join(" ");
    
  pages.push({
    title: page.hero.heading,
    url: `/study-abroad/study-in-${slug}`,
    content
  });
});

// Scholarship pages
Object.keys(scholarshipsData).forEach(slug => {
  const page = scholarshipsData[slug];
  const content = page.sections
    .map(sec => [
      sec.title,
      ...(sec.content || []),
      ...(sec.subsections?.flatMap(sub => sub.content) || [])
    ])
    .flat()
    .join(" ");

  pages.push({
    title: page.title,
    url: `/scholarships/scholarships-in-${slug}`,
    content
  });
});

export default pages;
