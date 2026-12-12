import React from "react";
import { Button, SectionHeading } from "./ui";
import instal from "../assets/insta-1.jpg";
import insta2 from "../assets/insta-2.jpg";
import insta3 from "../assets/insta-3.jpg";
import insta4 from "../assets/insta-4.jpg";
import insta5 from "../assets/insta-5.jpg";
import insta6 from "../assets/insta-6.jpg";

const Insta = () => {
  const instaImages = [instal, insta2, insta3, insta4, insta5, insta6];

  return (
    <div id="Contact" className="bg-surface border-t border-line">
      <div className="section container-page">
        <SectionHeading eyebrow="Our Instagram Shop" title="Follow on Instagram" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Instagram ${index + 1}`}
              className="w-full h-32 sm:h-40 object-cover rounded-card"
            />
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Button variant="outline">#HyperMachines</Button>
        </div>
      </div>
    </div>
  );
};

export default Insta;
