import React from "react";
import { FiTruck, FiShield, FiRotateCcw, FiGift } from "react-icons/fi";

const servicesData = [
  { Icon: FiTruck, title: "Worldwide Shipping", description: "We deliver products to over 100 countries quickly and safely." },
  { Icon: FiShield, title: "Secure Payment", description: "Your payments are encrypted and safe with us." },
  { Icon: FiRotateCcw, title: "Easy Returns", description: "Hassle-free returns within 30 days for all products." },
  { Icon: FiGift, title: "Special Gifts", description: "Surprise your loved ones with our curated gift options." },
];

const Services = () => (
  <div id="Services" className="bg-surface border-y border-line">
    <div className="section container-page grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {servicesData.map(({ Icon, title, description }) => (
        <div key={title} className="flex flex-col items-center gap-3 text-center">
          <span className="w-14 h-14 flex items-center justify-center rounded-full bg-primary-soft text-primary">
            <Icon size={26} />
          </span>
          <h3 className="title-card">{title}</h3>
          <p className="text-sm text-muted">{description}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Services;
