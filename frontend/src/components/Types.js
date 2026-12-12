import React from "react";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const Types = () => {
  const banners = [
    { img: banner1, discount: "60% Off", title: "Wireless Devices", delay: 100 },
    { img: banner2, discount: "40% Off", title: "EarBuds", delay: 200 },
    { img: banner3, discount: "75% Off", title: "Smart Watches", delay: 300 },
  ];

  return (
    <div id="Types" className="section container-page grid md:grid-cols-3 gap-6">
      {banners.map((item, index) => (
        <div
          key={index}
          className="flex flex-col justify-center items-end gap-4 bg-cover bg-center p-6 lg:p-8 rounded-card h-[260px] lg:h-[320px] transition-shadow hover:shadow-lg"
          style={{ backgroundImage: `url(${item.img})` }}
        >
          <p className="text-accent text-sm font-semibold border border-accent rounded-control px-3 py-1">
            {item.discount}
          </p>
          <h2 className="title-page text-end text-white">
            {item.title.split(" ").map((word, i) => (
              <React.Fragment key={i}>
                {word} <br />
              </React.Fragment>
            ))}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default Types;
