import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export const RedCTA = ({ text, href, className = "", type = "button", ...props }) => {
  if (href) {
    return (
      <Link
        href={href} target="_blank"
        className={`w-full  inline-flex items-center justify-center gap-2 bg-red hover:opacity-90 text-white font-medium rounded-md transition duration-200 text-sm xl:text-md  px-4 py-2  ${className}`}
        {...props}
      >
        {text}
        <ChevronRightIcon width={18} />
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`w-full  inline-flex items-center justify-center gap-2 bg-red hover:opacity-90 text-white font-medium px-4 py-2 rounded-md transition whitespace-nowrap duration-200 ${className}`}
      {...props}
    >
      {text}
      <ChevronRightIcon width={18} />
    </button>
  );
};
