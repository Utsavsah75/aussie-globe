import React from "react";
import Hero from "components/sections/Hero";
import { BlogContent, RelatedArticle } from "components";
import data from "@/data/data.json";

const generateSlug = (heading) =>
  heading.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

export async function generateStaticParams() {
  return data.blogs.map(blog => ({
    slug: generateSlug(blog.heading),
  }));
}

export default function BlogPage({ params }) {
  const { slug } = params;

  const blog = data.blogs.find(b => generateSlug(b.heading) === slug);

  if (!blog) return <div>Blog not found</div>;

  return (
    <>
      <Hero
        heading={blog.heading}
        description={blog.description}
        breadcrumb="Resources > Blog"
        statusItems={[]}
        searchBar={{ show: false }}
        redCTA={{ show: true, text: "Get a Free Consultation", href:"/contact" }}
        outlineCTA={{ show: true, text: "Explore Latest Blog" , href:"/resources#blog"}}
        image=""
        showForm={false}
        showContactToggle={true}
      />
      <BlogContent blogContent={blog} />
      <RelatedArticle currentSlug={params.slug} />
    </>
  );
}
