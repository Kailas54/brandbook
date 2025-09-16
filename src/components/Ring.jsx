import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";

export default function MyModel(props) {
  const group = useRef();
  const { scene, animations } = useGLTF("/assets/ring1.glb"); // put in public folder
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play the first animation by default
    if (actions && Object.keys(actions).length > 0) {
      actions[Object.keys(actions)[0]].play();
    }
  }, [actions]);

  return <primitive ref={group} object={scene} {...props} />;
}
