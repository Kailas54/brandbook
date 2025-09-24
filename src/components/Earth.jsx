import { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';

export default function Model(props) {
  const group = useRef();
  const gltf = useGLTF('/assets/earth_globe_hologram_2mb_looping_animation.glb');
  const { actions } = useAnimations(gltf.animations, group);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      // Play the first animation by default
      const firstAnimation = Object.values(actions)[0];
      firstAnimation.play();
    }
  }, [actions]);

  return <primitive ref={group} object={gltf.scene} {...props} />;
}
