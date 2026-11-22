'use client'
import { Box } from '@react-three/drei'
import { Canvas } from '@react-three/fiber';
import React from 'react'

const ThreeScene = () => {
  return (
    <Canvas camera={{ position: [1, 3, -1], fov: 75 }}>
        <Box position={[0, 0, 0]} scale={[1, 1, 1]} material-color="light blue"></Box>
    </Canvas>
  )
}

export default ThreeScene;