// MyModel.jsx
import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function MyModel(props) {
  const group = useRef();
  const { scene, animations } = useGLTF("/assets/robot1.glb");
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play the first animation once
    if (actions && animations.length > 0) {
      const action = actions[animations[0].name];
      action.setLoop(THREE.LoopOnce, 1); // play once
      action.clampWhenFinished = true;  // freeze last frame
      action.play();
    }
  }, [actions, animations]);

  // Log position and rotation every frame
  useFrame(() => {
    if (group.current) {
      const pos = group.current.position;
      const rot = group.current.rotation;
      console.log(
        `Position: x=${pos.x.toFixed(2)}, y=${pos.y.toFixed(2)}, z=${pos.z.toFixed(2)} | ` +
        `Rotation: x=${rot.x.toFixed(2)}, y=${rot.y.toFixed(2)}, z=${rot.z.toFixed(2)}`
      );
    }
  });

  return <primitive ref={group} object={scene} {...props} />;
}
