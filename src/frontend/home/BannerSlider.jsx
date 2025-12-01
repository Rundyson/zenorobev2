import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import SliderItem from "./SliderItem";

const bannerData = [
  { img: "slide-1.jpg", header: "Winter Sale", subheader: "Up to 50% Off" },
  { img: "slide-2.jpg", header: "New Arrivals", subheader: "Check Out Now" },
  { img: "slide-3.jpg", header: "Best Deals", subheader: "Limited Offer" },
];

const BannerSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    pauseOnHover: false,
  };

  return (
    <section className="banner-slider">
      <Slider {...settings}>
        {bannerData.map((item, index) => (
          <SliderItem
            img={item.img}
            header={item.header}
            subheader={item.subheader}
            key={index}
          />
        ))}
      </Slider>
    </section>
  );
};

export default BannerSlider;
