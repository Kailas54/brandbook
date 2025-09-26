import React from 'react';
import './Why.css'; // Assuming you have a CSS file for styling

const BrandBookSection = () => {
  return (
    <div className="brand-book-section">
      <div className='mt-[500px] max-w-[350px]'>
        <h1 className='text-[aliceblue] text-3xl -mt-[500px] text-left font-[surgena] '>Why <span className="bg-gradient-to-r from-[#13B79C] via-[#08a9ee] bg-clip-text text-transparent">Brand Book?</span></h1>
        <p className='text-white text-[1.1em] font-[gilroy-light] mt-[30px]'>Because Brands Deserve More Than Just Aesthetic – They Deserve Alignment.</p>
      </div>
      <div className='ml-[400px] -mt-[300px] '  >
        <img src="/assets/Line 3.png" alt="line" srcset="" />
      </div>
      <div className="features-list">
        <ul>
          <li className='flex items-center mb-2 text-[1.1rem] font-[gilroy-light]'><span className="icon"><img src="/assets/AI-Integrated Workflows 1.png" alt="" /></span> AI-Integrated Workflows</li>
          <li className='flex items-center mb-2 text-[1.1rem] font-[gilroy-light]'><span className="icon"><img src="/assets/Multicultural Perspective 1 (1).png" alt="" /></span> Multicultural Perspective</li>
          <li className='flex items-center mb-2 text-[1.1rem] font-[gilroy-light]'><span className="icon"><img src="/assets/Unified Creative-Technology Team 1 (1).png" alt="" /></span> Unified Creative-Technology Team</li>
          <li className='flex items-center mb-2 text-[1.1rem] font-[gilroy-light]'><span className="icon"><img src="/assets/Brand-Led, Goal-Driven 1.png" alt="" /></span> Brand-Led, Goal-Driven</li>
          <li className='flex items-center mb-2 text-[1.1rem] font-[gilroy-light]'><span className="icon"><img src="/assets/Agile, Adaptive & Scalable 1 (1) (1).png" alt="" /></span> Agile, Adaptive & Scalable</li>
        </ul>
      </div>
    </div>
  );
};

export default BrandBookSection;