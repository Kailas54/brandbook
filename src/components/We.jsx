import './We.css';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { Suspense } from 'react';
import Earth from './Earth';

function We() {
  return (
    <>
      <div className="heading-container">
        <h1 className="main-heading">What Are <span>We</span></h1>
        <p className="sub-heading">A Journey of Evolution. A Legacy of Creativity.</p>
        <p className='sec'>What began as a spark of creative ambition in 2008 has evolved into a global vision.</p>
        <div className='para'>
          <p className='expl'>
            BrandBook began its journey in Kerala, India, as a passionate media production house crafting compelling visual stories. 
            In 2017, we expanded to the UAE, building cross-border trust as a freelance creative partner. 
            By 2025, we evolved into a full-service creative agency with a presence in India and the UAE empowering brands across Qatar, Saudi Arabia, and beyond. 
            Today, we’re not just creators we’re strategic allies, blending art and algorithms to deliver bold ideas, digital innovation, and scalable impact. 
            In a fast-moving world, we help brands rise, resonate, and redefine what’s possible.
          </p>
        </div>

        {/* 3D Model Canvas on Front Layer */}
       
      </div>
    </>
  );
}

export default We;
