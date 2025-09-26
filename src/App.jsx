import React, { Suspense, useState, useEffect } from "react";
import Heading from "./components/Heading";
import Navbar from "./components/Navbar";
import Ring from "./components/Ring";
import { Canvas } from "@react-three/fiber";  
import Logo from "./components/Logo";
import Mountain from "./components/Mountain";
import { OrbitControls ,Center,TransformControls} from "@react-three/drei";
import Particles from "./components/Particles";
import About from "./components/About";
import Robot from "./components/Robot";
import Button from "./components/Button";
import Laser from "./components/Laser";
import We from "./components/We";
import Do from "./components/Do";
import Why from "./components/Why";
import Card from "./components/Card";
import Feature from "./components/Feature";
import Solutions from "./components/Solutions";
import PixelCard from "./components/PixelCard";
import Brands from "./components/Brands";
import LogoLoop from "./components/LogoLoop";
import Dhero from "./components/Dhero";
import Glow from "./components/Glow";

import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

// Alternative with image sources
const imageLogos = [
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
];
function App() {
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowRest(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section>
        <div className="-mt-31  h-screen sm:h-[80vh] lg:h-screen">
          <Heading />
          <Dhero/>
          <Canvas>
            <ambientLight intensity={3} />
            <directionalLight position={[1, 2, 4]} />
            <pointLight position={[2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[6.3, 0, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-9, -1, -2]} intensity={40} color={"#00ffff"} />
           
          </Canvas>
        </div>
      </section>
      <section>

        <div  style={{ height: "80vh", backgroundColor: "#000000" }} className="about-section">
          <About/>
          <Button/>

          <We />
          
            <Glow />
       
          
          
        </div>
        
      </section>
      <section>
        <div style={{height: "80vh",marginTop:"1180px"}}>
         
          <Do />
        </div>
        
      </section>
      <section>
        <div style={{height: "100vh"}}>
          <Why/>
        </div>
      </section>
      <section style={{height: "100vh"}}>
        <Feature/>
        <div style={{marginLeft:"100px"}}>
      <Card
  imageSrc="/assets/Business_Card_On_Fabric_Mockup_1 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="Delicio"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div style={{marginLeft:"500px" ,marginTop:"-300px"}}>
      <Card
  imageSrc="/assets/_M8A0642 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="CathyDoll"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div style={{marginLeft:"900px" ,marginTop:"-300px"}}>
  
      <Card
  imageSrc="/assets/01 (1) 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="Hyba"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div style={{marginLeft:"100px" ,marginTop:"130px"}}>
  
      <Card
  imageSrc="/assets/1M8A7712 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="Hyba"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div style={{marginLeft:"500px" ,marginTop:"-300px"}}>
  
      <Card
  imageSrc="/assets/Free Shopping Bag with Box Mockup 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="Rudraksh"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div style={{marginLeft:"900px" ,marginTop:"-300px"}}>
  
      <Card
  imageSrc="/assets/OLIVE MAIN 4   (1) 1.png"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="Luca"
  containerHeight="300px"
  containerWidth="300px"
  imageHeight="300px"
  imageWidth="300px"
  rotateAmplitude={12}
  scaleOnHover={1.2}
  showMobileWarning={false}
  showTooltip={true}
  displayOverlayContent={true}
  overlayContent={
    <p className="tilted-card-demo-text">
      
    </p>
  }
/>
</div>
<div className="top-10 left-5 relative flex flex-col md:flex-row justify-center items-center gap-6 p-6 w-full max-w-[90%] md:max-w-3xl mx-auto ">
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
        Explore Full Portfolio
      </button>

    </div>

      </section >
      <section className="h-[100vh] mt-100">
        <Solutions/>
        <div style={{marginLeft:"100px", display:"inline-flex"}}>
          <PixelCard variant="blue"/>
        </div>
        <div style={{marginLeft:"100px", display:"inline-flex"}}>
          <PixelCard variant="blue"/>
        </div>
        <div style={{marginLeft:"100px", display:"inline-flex"}}>
          <PixelCard variant="blue"/>
        </div>
      </section>
      <section>
        <Brands/>
       <div style={{ height: '200px', position: 'relative', overflow: 'hidden',zIndex:"9999"}}>
      <LogoLoop
        logos={techLogos}
        speed={100}
        direction="left"
        logoHeight={48}
        gap={40}
        
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technology partners"
      />
    </div>
      </section>
    </>
  );
}

export default App;
