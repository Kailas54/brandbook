import React, { Suspense, useState, useEffect } from "react";
import Heading from "./components/Heading";
import Navbar from "./components/Navbar";
import Ring from "./components/Ring";
import { Canvas } from "@react-three/fiber";  
import Logo from "./components/Logo";
import Mountain from "./components/Mountain";
import { OrbitControls } from "@react-three/drei";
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
        <div style={{ height: "100vh",background:"url(./assets/pic2.jpg)",backgroundSize:"cover",backgroundRepeat:"no-repeat" }}>
     
         
          <Heading />
          <Canvas>
            <ambientLight intensity={3} />
            <directionalLight position={[1, 2, 4]} />
            <pointLight position={[2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[6.3, 0, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-9, -1, -2]} intensity={40} color={"#00ffff"} />
            <Suspense fallback={null}>
              {/*<Logo scale={0.03} position={[0.9, -1.2, 4.6]} rotation={[0, 4, 0.1]} />*/}
              {showRest && (
                <>{/*
                  <Mountain scale={5} position={[0.41, -1.49, -2]} rotation={[0, Math.PI / 6, 0.1]} />*/}
                  
                </>
              )}
            </Suspense>
          </Canvas>
        </div>
      </section>
      <section>

        <div  style={{ height: "80vh", backgroundColor: "#000000" }} className="about-section">
          <Laser />
          {/* <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[1, 2, 4]} />
            <Robot scale={3} position={[-3.9,-1.5,0]} rotation={[0, -1, 0]} />
          </Canvas> */}

          <We />
          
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
  imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="BrandBook"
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
<div style={{marginLeft:"500px" ,marginTop:"-320px"}}>
      <Card
  imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="BrandBook"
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
<div style={{marginLeft:"900px" ,marginTop:"-320px"}}>
  
      <Card
  imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
  altText="Kendrick Lamar - GNX Album Cover"
  captionText="BrandBook"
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

      </section>
      <section>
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
