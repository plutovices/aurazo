'use client'
import { Box, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber';
import React from 'react'
import Aurazowallunit from '../models/Aurazowallunit';

const ThreeScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 1], fov: 80, near: 0.1, far: 100 }}>
        <ambientLight intensity={0.6} />
        <Aurazowallunit scale={0.19} position={[0,0, 0]} rotation={[0, 0, 0]} />
        <OrbitControls enableZoom={false}/> 
    </Canvas>
  )
}

export default ThreeScene;