import './We.css';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { Suspense } from 'react';
import Earth from './Earth';
import Glow from "./Glow";

function We() {
  return (
    <>
      <div className="heading-container">
        <h1 className="text-[aliceblue] text-3xl -mt-[500px] text-left font-[surgena] ml-[50%]">What Are <span className='bg-gradient-to-r 
  from-[#13B79C] via-[#08a9ee] 
  bg-clip-text 
  text-transparent
  font-[surgena] 
  text-3xl 
  font-bold 
  leading-normal'>We</span></h1>
        <p className="font-semibold text-white mt-5 text-center text-[1.2em] font-[gilroy-light] ml-[170px] w-[500px] max-w-[350px] sm:ml-[50px] lg:ml-[170px]">A Journey of Evolution. A Legacy of Creativity.</p>
        <div className='-ml-[400px] mt-20'>
          <p className='text-white
  mt-5
  text-justify
  text-base sm:text-[0.9rem] md:text-[1rem] lg:text-[1em]
  font-[gilroy-light]
  ml-40 sm:ml-8 md:ml-20 lg:ml-[150px]
  w-[90%] sm:w-[400px] md:w-[450px] lg:w-[500px]'>
            BrandBook began its journey in Kerala, India, as a passionate media production house crafting compelling visual stories. 
            In 2017, we expanded to the UAE, building cross-border trust as a freelance creative partner. 
            By 2025, we evolved into a full-service creative agency with a presence in India and the UAE empowering brands across Qatar, Saudi Arabia, and beyond. 
            Today, we’re not just creators we’re strategic allies, blending art and algorithms to deliver bold ideas, digital innovation, and scalable impact. 
            In a fast-moving world, we help brands rise, resonate, and redefine what’s possible.
          </p>
        </div>
         <p className='text-white
  mt-5
  text-center
  text-base font-semibold sm:text-[0.9rem] md:text-[1rem] lg:text-[1.2em]
  font-[gilroy-light]
  ml-2 sm:ml-8 md:ml-20 lg:ml-[150px]
  w-[90%] sm:w-[400px] md:w-[450px] lg:w-[500px]'>What began as a spark of creative ambition in 2008 has evolved into a global vision.</p>
       

        {/* 3D Model Canvas on Front Layer */}
       
      </div>
      
    </>
  );
}

export default We;
