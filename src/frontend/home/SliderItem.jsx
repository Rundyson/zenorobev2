import React from 'react';

const SliderItem = ({ img, header, subheader }) => {
  return (
    <div className="slider-item relative">
      <img
        src={`/img/${img}`}
        alt=""
        className="h-screen w-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      <div className="absolute md:left-20 bottom-10 left-4 text-white z-10">
        <h6 className="text-sm md:text-lg">{subheader}</h6>
        <h2 className="text-xl md:text-4xl font-bold">{header}</h2>
      </div>
    </div>
  );
};

export default SliderItem;
