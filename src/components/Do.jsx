import React, { useState } from "react";
import "./Do.css";

function Do() {
  const buttons = [
    {
      defaultText: "Branding",
      hoverText:
        "Our comprehensive branding services are crafted to turn ideas into unforgettable brands.",
      style: { top: "0px", left: "250px" }, // custom position
    },
    {
      defaultText: "Design",
      hoverText:
        "We create modern, user-friendly designs that blend creativity with functionality.",
      style: { top: "0px", left: "300px" },
    },
    {
      defaultText: "Development",
      hoverText:
        "From websites to apps, our development team builds scalable and robust solutions.",
      style: { top: "0px", left: "350px" },
    },
    {
      defaultText: "Marketing",
      hoverText:
        "We drive growth with data-driven marketing strategies tailored to your audience.",
      style: { top: "150px", left: "-500px" },
    },
    {
      defaultText: "Content",
      hoverText:
        "Engaging content creation that tells your story and connects with customers.",
      style: { top: "150px", left: "-448px" },
    },
    {
      defaultText: "Consulting",
      hoverText:
        "Expert advice to align your digital strategy with business goals.",
      style: { top: "150px", left: "-396px" },
    },
    {
      defaultText: "Animation",
      hoverText:
        "Dynamic animations that bring your brand to life across platforms.",
      style: { top: "300px", left: "-1250px" },
    },
    {
      defaultText: "AI Solutions",
      hoverText:
        "Cutting-edge AI tools that enhance efficiency and user experience.",
      style: { top: "300px", left: "-1194px" },
    },
    {
      defaultText: "Support",
      hoverText:
        "Dedicated support services to ensure smooth operation and client satisfaction.",
      style: { top: "300px", left: "-1141px" },
    },
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <>
      <div className="container">
        <h1 className="main-heading1">
          What We <span>Do</span>
        </h1>
        <p className="sub-heading1">
          Full-Spectrum Creative & Digital Solutions <br />
          Powered by Vision and Intelligence.
        </p>
      </div>

      <div className="comp">
        {buttons.map((btn, index) => (
          <div
            key={index}
            className="button"
            style={btn.style} // 👈 apply unique position
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div
              className={`button-text ${
                hoveredIndex === index ? "hovered" : ""
              }`}
            >
              {hoveredIndex === index ? btn.hoverText : btn.defaultText}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Do;
