import { StarIcon } from "@heroicons/react/20/solid";
import React from "react";

export const Testimonial = React.memo(({
  profileImage,
  reviewText,
  userName,
  userRole,
  rating,
  videoSrc,
  branch,
  maxLength = 140
}) => {
  const isLong = reviewText.length > maxLength;
  const truncatedText = isLong
    ? reviewText.slice(0, maxLength).trim() + "…"
    : reviewText;

  const branchToUrl = {
    rockdale: "https://www.google.com/maps/place/Aussieglobe+Education+and+Migration/@-33.9522782,151.1363199,17z",
    sydney: "https://www.google.com/maps/place/Aussieglobe+Education+and+Migration/@-33.8764535,151.2050102,17z",
  };

  // Normalize branch key
  const key = branch?.toLowerCase();
  const reviewLink = branchToUrl[key] ?? "https://www.google.com/maps/place/Aussieglobe+Education+and+Migration";

  return (
    <article className="flex flex-col gap-3 items-start h-full">
      {videoSrc && (
        <div className="w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-full mx-auto">
          <video
            src={videoSrc}
            controls
            className="w-full aspect-video rounded-lg"
            loading="lazy"
            aria-label={`Video testimonial by ${userName}`}
          />
        </div>
      )}

      <div className="flex gap-3 items-start w-full">
        <img
          src={profileImage}
          alt={`${userName} profile`}
          className="rounded-full w-10 h-10 object-cover"
          loading="lazy"
        />

        <div className="flex flex-col flex-1 w-full h-full">

          <div
            className="flex items-center gap-1 text-yellow-500 pb-2"
            aria-label={`${rating} star rating`}
          >
            {Array.from({ length: rating }).map((_, i) => (
              <StarIcon key={i} className="w-4 h-4 text-yellow-500" />
            ))}
          </div>

          <p className="text-zinc-800 flex-grow pb-4">
            “{truncatedText}”
            {isLong && (
              <a
                href={reviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-800 font-semibold ml-1 hover:underline text-sm"
                aria-label={`Read full review / location info for ${branch}`}
              >
                Read More
              </a>
            )}
          </p>

          <footer className="mt-auto">
            <p className="text-sm font-semibold text-yellow-500">{userName}</p>
            <p className="text-xs text-neutral-500">
              {userRole} — {branch}
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
});
