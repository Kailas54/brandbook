import React, { useRef, forwardRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, useAnimations } from "@react-three/drei";

const Model = forwardRef(({ url }, ref) => {
  const { scene, animations } = useGLTF(url);
  const { actions, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    if (actions) Object.values(actions).forEach((action) => action.play());
  }, [actions]);

  // Log exact position, rotation, scale every frame
  useFrame(() => {
    if (ref.current) {
      const pos = ref.current.position;
      const rot = ref.current.rotation;
      const scl = ref.current.scale;
      console.clear();
      console.log("Position:", pos.x, pos.y, pos.z);
      console.log("Rotation:", rot.x, rot.y, rot.z);
      console.log("Scale:", scl.x, scl.y, scl.z);
    }
  });

  return <primitive ref={ref} object={scene} position={[-0.40, -1.16, -3]} rotation={[0.28, -0.01, 0]} scale={[2, 2, 2]} />;
});

function App() {
  const modelRef = useRef();

  return (
    <Canvas camera={{ position: [0, 2, 7], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-10, 5, 5]} intensity={1} />
      <pointLight position={[-1, 1, 3]} intensity={1000} distance={10} decay={2} color="#00ffff" />
     
      
      <pointLight position={[3, 1, 3]} intensity={500} distance={10} decay={2} color="#00ffff" />

      <Model ref={modelRef} url="/assets/mountain6.glb" />

    
    </Canvas>
    
  );
}

export default App;
