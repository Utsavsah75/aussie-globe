import { CheckCircleIcon } from "@heroicons/react/24/outline";

export const SectionHeader = ({
  outlinetext,
  heading,
  subheading,
  className = "",
  showIcon = true,
}) => {
  return (
    <div className={`text-center space-y-3 py-section-sm ${className}`}>
      {outlinetext && (
        <div className="inline-flex items-center gap-2 text-xs md:text-sm text-gray-700 border border-gray-300 px-2 md:px-4 py-1 md:mb-2 rounded-md">
          {showIcon && <CheckCircleIcon className="w-5 h-5 text-green" />}
          {outlinetext}
        </div>
      )}

      {heading && (
        <h2 className="text-2xl lg:text-4xl font-bold text-blue">{heading}</h2>
      )}

      {subheading && (
        <p className={`text-xs md:text-base text-gray-500 w-full xl:w-1/2 md:w-4/5 text-center mx-auto ${className}`}>
          {subheading}
        </p>
      )}
    </div>
  );
};
