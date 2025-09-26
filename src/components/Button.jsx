import React from "react";

export default function GlowingButton() {
  return (
    <div className="-top-70 -left-90 relative flex flex-col md:flex-row justify-center items-center gap-6 p-6 w-full max-w-[90%] md:max-w-3xl mx-auto ">
      {/* Button 1 */}
      <button className="
  text-white
  relative
  inline-flex
  items-center
  justify-center
  px-4 sm:px-6 md:px-8
  py-2 sm:py-3 md:py-3
  h-12 sm:h-14 md:h-14
  w-40 sm:w-52 md:w-60
  rounded-[30px] sm:rounded-[40px] md:rounded-[49px]
  bg-[rgba(213,241,236,0.01)]
  shadow-[inset_1px_1px_8px_rgba(236,246,244,0.25)]
  overflow-hidden
  text-[16px] sm:text-[18px] md:text-[20px]
  font-light
  font-sans
  transition-transform
  hover:shadow-[inset_1px_1px_10px_#00ffff]
">
        Explore Our Story
      </button>

      {/* Button 2 */}
      <button className="relative inline-flex items-center justify-center px-7 py-3 h-14 w-60 rounded-[49px] bg-[rgba(213,241,236,0.01)] shadow-[inset_1px_1px_8px_rgba(236,246,244,0.25)] overflow-hidden text-white text-[20px] font-light font-sans transition-transform hover:shadow-[inset_1px_1px_10px_#00ffff]">
        View Our Work
      </button>
    </div>
  );
}
