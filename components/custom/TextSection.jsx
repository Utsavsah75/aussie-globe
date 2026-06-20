import React from 'react';

export const TextSection = ({
  heading,
  paragraphs = [],
  image,
  imagePosition = 'right',
  onlyText = false,
  listItems = [],
  listTitle = '',
  stacked = false,
}) => {
  if (onlyText) {
    return (
      <div className=" py-section xl:py-section-md ">
        <div className=" mx-auto flex flex-col space-y-6">
          {listTitle && (
            <h2 className="text-2xl lg:text-4xl font-bold text-blue text-center">{listTitle}</h2>
          )}

          {paragraphs.map((para, idx) => (
            <p key={idx} className=" text-lg text-justify">
              {para}
            </p>
          ))}

          {listItems.length > 0 && (
            <ul className="  text-lg list-disc mx-section  space-y-2">
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  if (stacked) {
    return (
      <div className=" py-section xl:py-section-md">
        <div className=" flex flex-col space-y-4">
          <h2 className="text-2xl lg:text-4xl font-bold text-blue text-center">{heading}</h2>
          {paragraphs.map((para, idx) => (
            <p key={idx} className=" text-lg text-gray-700 text-justify w-full">
              {para}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className=" py-section xl:py-section-md">
      <h2 className="text-2xl lg:text-4xl font-bold text-blue pb-4 lg:pb-6">{heading}</h2>
      <div
        className={` grid grid-cols-1 lg:grid-cols-12 gap-12 ${imagePosition === 'left' ? 'lg:grid-flow-row-dense' : ''
          }`}
      >
        <div className="lg:col-span-7 flex flex-col justify-start space-y-6">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="text-base md:text-lg text-justify">
              {para}
            </p>
          ))}
        </div>

        {image && (
          <div className="lg:col-span-5 flex">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};
