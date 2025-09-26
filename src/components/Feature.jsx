import React from "react";
import "./Feature.css";

const FeaturedWorks = () => {
  return (
    <section className="mt-[200px]">
      <h2 className="text-[aliceblue] text-3xl -mt-[500px] text-center font-[surgena] ml-[0%]">
        <span className="bg-gradient-to-r from-[#13B79C] via-[#08a9ee] bg-clip-text text-transparent text-center ">Featured</span> Works.
      </h2>
      <p className="ml-[30%] mb-20 relative font-semibold text-white mt-5 text-center text-[1.2em] font-[gilroy-light] ml-[170px] w-[500px] max-w-[550px] sm:ml-[50px] lg:ml-[450px]">
        Impact – Driven Work. Global Reach.
      </p>
    </section>
  );
};

export default FeaturedWorks;
