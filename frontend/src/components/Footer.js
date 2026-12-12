import React, { useState } from "react";
import { Link } from "react-scroll";
import { FiArrowUp } from "react-icons/fi";
import { Button } from "./ui";
import { useToast } from "./Toast";

import client1 from "../assets/client1.png";
import client2 from "../assets/client2.png";
import client3 from "../assets/client3.png";
import client4 from "../assets/client4.png";
import client5 from "../assets/client5.png";
import client6 from "../assets/client6.png";
import google from "../assets/google.jpg";
import apple from "../assets/apple.jpg";
import pay1 from "../assets/pay-1.jpg";
import pay2 from "../assets/pay-2.jpg";
import pay3 from "../assets/pay-3.jpg";
import pay4 from "../assets/pay-4.jpg";

const Footer = () => {
  const [email, setEmail] = useState("");
  const toast = useToast();

  const clients = [client1, client2, client3, client4, client5, client6];
  const payments = [pay1, pay2, pay3, pay4];

  const handleSubmit = () => {
    toast("Newsletter sign-up is not available yet.");
  };

  const links = ["Home", "About", "Products", "Services", "Contact"];

  return (
    <div id="About" className="w-full bg-surface border-t border-line">
      <div className="bg-primary">
        <div className="container-page py-6 flex flex-wrap justify-center items-center gap-6">
          {clients.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`client${i + 1}`}
              className="w-[96px] md:w-[120px] opacity-70 cursor-pointer hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </div>

      <div className="section container-page grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr]">
        <div className="flex flex-col items-start gap-4">
          <h2 className="title-sub">Hyper Machines</h2>
          <p className="text-sm text-muted">
            Hyper Machines Shop is your one-stop online store for all things electronics. From headphones and smart watches to laptops and cameras, we deliver quality products with fast shipping and excellent customer service.
          </p>
          <h3 className="title-card">Download Our App</h3>
          <div className="flex gap-3">
            <img src={google} alt="Google Play" className="w-28" />
            <img src={apple} alt="App Store" className="w-28" />
          </div>
        </div>

        <div>
          <h3 className="title-card mb-3">Useful Links</h3>
          <ul className="flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <li key={link} className="text-muted cursor-pointer hover:text-primary">{link}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <input
              type="email"
              aria-label="Email"
              placeholder="Enter valid email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input min-w-0"
            />
            <Button onClick={handleSubmit}>Subscribe</Button>
          </div>
          <div className="flex gap-3">
            {payments.map((img, i) => (
              <img key={i} src={img} alt={`pay${i + 1}`} className="w-[50px] rounded-control border border-line" />
            ))}
          </div>
          <p className="text-sm text-muted">&copy; 2025 Powered by Debug Entity</p>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40">
        <Link
          to="hero"
          offset={-100}
          smooth={true}
          aria-label="Back to top"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-primary text-white cursor-pointer shadow-lg hover:bg-primary-hover"
        >
          <FiArrowUp className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default Footer;
