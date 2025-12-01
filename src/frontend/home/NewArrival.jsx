import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import CardItem from "./CardItem";
import { newArrivalArray } from "./New-arrival-data";

const NewArrival = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 520,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <section className="new-arrival py-10">
      <div className="container">
        <Slider {...settings}>
          {newArrivalArray.map((item, index) => (
            <CardItem item={item} key={index} />
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default NewArrival;
