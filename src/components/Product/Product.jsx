import React from 'react'
import styles from "./product.module.css"
import { Canvas } from '@react-three/fiber';

const product = () => {
  return (
    <section id="product-viewer">
        <h2 className={styles.productTitle}>Take A Look</h2>
        <div className={`${styles.productContainer} glass glass-medium glass-hover wall-unit`}>
            <div className={styles.productDescription}>
                <h2>
                    Aurazo Wall Unit 
                </h2>
                <p> 
                    Experience the perfect blend of style and functionality with our Aurazo Wall Unit. <br/> Designed to complement any modern space, it offers both aesthetic appeal and practical storage solutions.
                </p>
            </div>
            <div className="product-display">
            <Canvas id="canvas" >
                <Box></Box>
            </Canvas>
            </div>
        </div>
    </section>
  )
}

export default product;