import React from "react";
import deal from "../assets/deal-bg.jpg";

const Banner = () => {
  return (
    <div className="section container-page">
      <div
        className="w-full h-[240px] md:h-[300px] rounded-card bg-cover bg-center flex flex-col justify-center items-center gap-2 px-5 text-center"
        style={{ backgroundImage: `url(${deal})` }}
      >
        <p className="text-accent text-sm font-semibold uppercase tracking-wide">EveryDay Shopping</p>
        <h2 className="title-page text-white">Deal of the Day</h2>
      </div>
    </div>
  );
};

export default Banner;
