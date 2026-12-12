import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/hero");
        console.log("Hero data received:", res.data); // THIS WILL SHOW US WHAT DATA YOU'RE GETTING
        setSlides(res.data);
      } catch (err) {
        console.error("Error fetching hero:", err);
      }
    };
    fetchHero();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  // Show message if no slides
  if (slides.length === 0) {
    return (
      <div id="hero" className="w-full h-[480px] md:h-[640px] pt-16 bg-line flex items-center justify-center px-5 text-center">
        <p className="title-sub">No hero images found. Check console for data.</p>
      </div>
    );
  }

  return (
    <div id="hero" className="hero-slider">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div 
              className="w-full h-[480px] md:h-[640px] bg-cover bg-[position:75%_center] md:bg-center flex items-center"
              style={{ backgroundImage: `url(http://localhost:5000${slide.img})` }}
            >
              <div className="container-page">
                <h1 className="title-hero text-white">SALES 50%</h1>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Hero;