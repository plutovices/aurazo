'use client'
import { Box, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber';
import React from 'react'
import { ContactShadows } from "@react-three/drei";
import Aurazowallunit from '../models/Aurazowallunit';
import StudioLights from '../StudioLights/StudioLights';

const ThreeScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 1], fov: 80, near: 0.1, far: 100 }}>
        {/* <StudioLights />
         */}

         <ambientLight intensity={1.2} />

  <hemisphereLight
    skyColor="#ffffff"
    groundColor="#34344f"
    intensity={1.5}
  />

  <directionalLight position={[5, 8, 6]} intensity={3} />

  <directionalLight
    position={[-6, 2, -4]}
    intensity={2}
    color="#829cff"
  />

  <pointLight position={[0, 2, 8]} intensity={2} />
        <Aurazowallunit scale={0.19} position={[0,0, 0]} rotation={[0, 0, 0]} />
        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.45}
          scale={12}
          blur={2.7}
          far={4}
          resolution={1024}
          color="#000000"
        />
        <OrbitControls enableZoom={false}/> 
    </Canvas>
  )
}

export default ThreeScene;