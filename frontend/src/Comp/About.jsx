// src/Comp/About.jsx

import React from "react";
import aboutImg from "../assets/about.png";

const About = () => {
  return (
    <div className="about">

      <div className="about-container">

        {/* Left Content */}

        <div className="about-content">

          <h1 className="about-title">
            About iStore Accessories
          </h1>

          <p className="about-description">
            Welcome to <strong>iStore Accessories</strong>, your trusted
            destination for premium Apple accessories. We provide
            high-quality products designed to enhance your Apple
            experience with style, performance, and reliability.
          </p>

          <p className="about-description">
            Explore our collection of MagSafe chargers, AirPods,
            charging cables, power adapters, protective cases,
            Apple Watch accessories, and many more genuine
            accessories at affordable prices.
          </p>

          <p className="about-description">
            Our mission is to deliver premium products,
            secure shopping, fast delivery, and excellent
            customer service to every customer.
          </p>

          <p className="about-description">
            Thank you for choosing
            <strong> iStore Accessories</strong>. ❤️
          </p>

        </div>

        {/* Right Image */}

        <div className="about-image">

          <img
            src={aboutImg}
            alt="iStore Accessories"
            className="about-img"
          />

        </div>

      </div>

    </div>
  );
};

export default About;