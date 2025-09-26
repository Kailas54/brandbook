import React, { useState } from "react";

function Do() {
  const buttons = [
    {
      defaultText: "Branding",
      hoverText:
        "Our comprehensive branding services are crafted to turn ideas into unforgettable brands.",
    },
    {
      defaultText: "Digital Marketing",
      hoverText:
        "Our Digital Marketing fuse performance-driven strategies, story-led engagement to deliver growth and connection.",
    },
    {
      defaultText: "Graphic Design",
      hoverText:
        "We blend creativity with strategic insight that just don't look impressive but work to achieve your brand goals.",
    },
    {
      defaultText: "Video Production",
      hoverText:
        "We craft cinematic experiences that shape perceptions and spark conversations in just seconds.",
    },
    {
      defaultText: "AI Solutions",
      hoverText:
        "From launch to scaling, we stay with you, optimizing, adapting, and celebrating results.",
    },
    {
      defaultText: "App & Web Development",
      hoverText:
        "We connect your brand with influencers who genuinely resonate with your target audience.",
    },
    {
      defaultText: "Influencer Marketing",
      hoverText:
        "We develop high performance applications designed to meet real world needs and enhance user efficiency instantly.",
    },
    {
      defaultText: "Business Automations",
      hoverText:
        "We help you reclaim time, cut costs, eliminate human errors, freeing you to focus on what truly matters.",
    },
    {
      defaultText: "CRM",
      hoverText:
        "We deploy smart CRM systems that organize data and personalize every customer touchpoint.",
    },
  ];

  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="px-4 md:px-16 lg:px-32 -mt-152">
      {/* Heading */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-[aliceblue] text-3xl -mt-[500px] text-left font-[surgena] ml-[50%]">
          What We{" "}
          <span className="bg-gradient-to-r from-[#13B79C] via-[#08a9ee] bg-clip-text text-transparent">
            Do
          </span>
        </h1>
        <p className="relative font-semibold text-white mt-5 text-center text-[1.2em] font-[gilroy-light] ml-[170px] w-[500px] max-w-[550px] sm:ml-[50px] lg:ml-[390px]">
          Full-Spectrum Creative & Digital Solutions
          Powered by Vision and Intelligence.
        </p>
      </div>

      {/* Buttons */}
      <div className="ml-[100px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {buttons.map((btn, index) => (
          <div
            key={index}
            className="text-white
  relative
  inline-flex
  items-center
  justify-center
  px-4 sm:px-6 md:px-8
  py-2 sm:py-3 md:py-3
  h-40 sm:h-14 md:h-14 lg:h-35
  w-47 sm:w-52 md:w-60 lg:w-80
  rounded-[60px] sm:rounded-[40px] md:rounded-[49px] lg:rounded-[80px]
  bg-[rgba(213,241,236,0.01)]
  shadow-[inset_1px_1px_8px_rgba(236,246,244,0.25)]
  overflow-hidden
  text-[16px] sm:text-[18px] md:text-[20px]
  font-light
  font-sans
  transition-transform
  hover:shadow-[inset_1px_1px_10px_#00ffff]"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <p className="text-center text-sm sm:text-base md:text-[16px] font-medium font-[gilroy-light] ">
              {hoveredIndex === index ? btn.hoverText : btn.defaultText}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Do;
