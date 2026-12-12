import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiStar, FiMessageCircle } from "react-icons/fi";
import { Card, SectionHeading } from "./ui";
import { reviewdata } from "../export";

const Reviews = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 3 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  return (
    <div id="Reviews" className="section container-page">
      <SectionHeading eyebrow="1300+ Customer Reviews" title="Our Customers Love Us" />

      <div className="w-full">
        <Slider {...settings}>
          {reviewdata.map((item, index) => (
            <div key={index} className="px-2 pb-2">
              <Card className="flex flex-col items-center gap-3 p-6 text-center">
                <FiMessageCircle className="text-primary text-2xl" />
                <img src={item.img} alt={item.name} className="w-16 h-16 rounded-full object-cover" />
                <p className="text-muted">"{item.text}"</p>
                <div className="flex gap-1 text-primary">
                  {Array(item.rating)
                    .fill()
                    .map((_, i) => (
                      <FiStar key={i} className="fill-current" />
                    ))}
                </div>
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted">{item.post}</p>
                </div>
              </Card>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Reviews;
