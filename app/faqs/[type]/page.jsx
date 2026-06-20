// /app/faqs/[type]/page.jsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "components/sections/SectionHeader";
import data from "@/data/faqs.json";
import FAQToggle from "./FAQToggle";
import { HomeIcon } from "@heroicons/react/24/outline";

// Generate all static paths
export async function generateStaticParams() {
  return Object.keys(data).map((key) => ({
    type: `${slugify(key)}`, 
  }));
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

export default function FAQPage({ params }) {
  const { type } = params;

  // Remove prefix/suffix to get original key
  const key = type.replace(/^study-in-/, "").replace(/-faq$/, "");
  const faqData = data[key];

  if (!faqData) return notFound();

  function toTitleCase(str) {
    return str
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  const displayLabel = toTitleCase(key);

  return (
    <div className="w-full max-w-5xl mx-auto py-section-md md:mt-28 mt-8">
      <div className="mb-6">
        <nav
          className="bg-blue/5 rounded px-2 py-1 inline-flex items-center text-sm font-medium ms-2"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="text-blue hover:underline flex items-center">
            <HomeIcon className="h-4 w-4 mr-1" />
          </Link>
          <span className="mx-1">{">"}</span>
          <Link href="/faqs" className="text-blue hover:underline font-medium">
            FAQ
          </Link>
          <span className="mx-1">{">"}</span>
          <span className="text-blue font-medium"> {displayLabel}</span>
        </nav>
      </div>

      <SectionHeader heading={`Frequently Asked Questions - ${displayLabel}`} />

      <FAQToggle faqData={faqData} />
    </div>
  );
}
