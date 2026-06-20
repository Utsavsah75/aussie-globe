"use client";
import React, { useState } from "react";
import { VideoTestimonial } from "components";

const ExpertStoriesSearchForm = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim());
  };

  return (
    <></>
  );
};

export const ExpertStories = () => {
  const handleSearch = (searchQuery) => {

  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 py-section-lg">

      {/* Two columns below main title */}
      <div
        className="flex flex-col lg:flex-row gap-12 items-start"
        aria-labelledby="expert-stories-heading"
      >
        {/* Left column */}
        <div className="lg:w-1/3 flex flex-col space-y-6">
          <div>
            <p className="font-bold text-2xl text-blue mb-2 leading-tight">Watch Expert Insights & Success Stories</p>
            <p>Learn directly from migration experts, university representatives, and successful students.</p>
          </div>
          <ExpertStoriesSearchForm onSearch={handleSearch} />
        </div>

        {/* Right column */}
        <div className="lg:w-2/3">
          <VideoTestimonial heading={false} className="mt-[-1rem]" />
        </div>
      </div>
    </section>
  );
};
