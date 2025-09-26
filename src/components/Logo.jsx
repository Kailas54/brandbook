import React, { useRef, useState, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Logo(props) {
  const group = useRef();
  const { scene } = useGLTF("/assets/logo4.glb");

  const [baseY, setBaseY] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [animating, setAnimating] = useState(false);
  const targetYRef = useRef(0);
  const timerRef = useRef(null);

  // Set initial position and baseY
  useEffect(() => {
    if (props.position) {
      setBaseY(props.position[1]);
      targetYRef.current = props.position[1];
      if (group.current) group.current.position.y = props.position[1];
    }

    // Ensure model always renders in front
    if (group.current) {
      group.current.renderOrder = 999; // High render order
      group.current.traverse((child) => {
        if (child.isMesh) {
          child.material.depthTest = false; // Always render on top
        }
      });
    }
  }, [props.position]);

  // Smooth animation for Y position
  useFrame(() => {
    if (!group.current || !animating) return;

    const currentY = group.current.position.y;
    const targetY = targetYRef.current;

    group.current.position.y = THREE.MathUtils.lerp(currentY, targetY, 0.05);

    if (Math.abs(currentY - targetY) < 0.001) {
      group.current.position.y = targetY;
      setAnimating(false);
    }
  });

  const moveTo = (y) => {
    targetYRef.current = y;
    setAnimating(true);
  };

  const handlePointerEnter = (e) => {
    e.stopPropagation();
    if (hovered || animating) return;

    setHovered(true);
    document.body.style.cursor = "pointer";
    moveTo(baseY + 0.3);

    // Auto return after 2s
    timerRef.current = setTimeout(() => {
      moveTo(baseY);
      document.body.style.cursor = "default";
      setHovered(false);
      timerRef.current = null;
    }, 2000);
  };

  const handlePointerLeave = (e) => {
    e.stopPropagation();
    if (!hovered) return;

    moveTo(baseY);
    document.body.style.cursor = "default";

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHovered(false);
  };

  return (
    <primitive
      ref={group}
      object={scene}
      {...props}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      renderOrder={999} // Ensure it's drawn on top
    />
  );
}
