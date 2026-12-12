import React from "react";
import { useNavigate } from "react-router-dom";
import cat1 from "../assets/speaker1.jpg";
import cat2 from "../assets/laptop2.webp";
import cat3 from "../assets/swatch3.jpeg";
import cat4 from "../assets/earbuds3.webp";
import cat5 from "../assets/cat5.jpg";
import cat6 from "../assets/mouse1.webp";
import cat7 from "../assets/usb1.jpeg";
import { Button, SectionHeading } from "./ui";

const Category = () => {
  const navigate = useNavigate();

  const categories = [
    { img: cat1, name: "Speakers" },
    { img: cat2, name: "Laptops" },
    { img: cat3, name: "Watches" },
    { img: cat4, name: "Earbuds" },
    { img: cat5, name: "Cameras", value: "Camera" },
    { img: cat6, name: "Mouse" },
    { img: cat7, name: "USB" },
  ];

  return (
    <div id="category" className="section container-page">
      <SectionHeading eyebrow="Favorite Items" title="Popular Category" />

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6">
        {categories.map((cat, index) => (
          <div
            key={index}
            onClick={() => navigate(`/products?category=${cat.value || cat.name}`)}
            className="group flex flex-col items-center gap-3 cursor-pointer"
          >
            <div className="card w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden transition-shadow group-hover:shadow-lg">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="title-card group-hover:text-primary">{cat.name}</h3>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Button variant="outline" onClick={() => navigate("/products")}>View all</Button>
      </div>
    </div>
  );
};

export default Category;
