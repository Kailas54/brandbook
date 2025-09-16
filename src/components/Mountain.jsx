import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function Mountain(props) {
  const group = useRef();
  const { scene } = useGLTF("/assets/mountain.glb");
  const { size } = useThree();
  const targetRotation = useRef(0);

  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize mouse X (-1 → 1), then scale to small angle (e.g., ±0.3 rad)
      targetRotation.current = ((event.clientX / size.width) * 2 - 1) * 0.1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [size.width]);

  useFrame(() => {
    if (group.current) {
      // Smoothly interpolate towards target rotation
      group.current.rotation.y += (targetRotation.current - group.current.rotation.y) * 0.05;
    }
  });

  return <primitive ref={group} object={scene} {...props} />;
}
