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


function App() {
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowRest(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section>
        <div style={{ height: "90vh" }}>
          <Particles
    particleColors={['#ffffff', '#ffffff']}
    particleCount={500}
    particleSpread={10}
    speed={0.2}
    particleBaseSize={100}
    moveParticlesOnHover={true}
    alphaParticles={false}
    disableRotation={false}
  />
         
          <Heading />
          <Navbar /> 
          <Canvas>
            <ambientLight intensity={6} />
            <directionalLight position={[1, 2, 4]} />
            <pointLight position={[2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-2, -1, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[6.3, 0, -2]} intensity={20} color={"#00ffff"} />
            <pointLight position={[-9, -1, -2]} intensity={40} color={"#00ffff"} />
            <Suspense fallback={null}>
              <Logo scale={0.03} position={[0.9, -1.2, 4.6]} rotation={[0, 4, 0.1]} />
              {showRest && (
                <>
                  <Mountain scale={5} position={[0.41, -1.19, -2]} rotation={[0, Math.PI / 6, 0.1]} />
                  
                </>
              )}
            </Suspense>
          </Canvas>
        </div>
      </section>
      <section>
        <div  style={{ height: "90vh", backgroundColor: "#fff" }} className="about-section">
          
          <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[1, 2, 4]} />
            <Robot scale={3} position={[-3.9,-1.5,0]} rotation={[0, -1, 0]} />
           
          </Canvas>
        </div>
      </section>
    </>
  );
}

export default App;
