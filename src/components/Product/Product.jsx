import React from 'react'
import styles from "./product.module.css"
import ThreeScene from '../ThreeScene/ThreeScene'


const product = () => {
  return (
    <section id="product-viewer" style={{gap: '35px', display: 'grid'}}>
        <h2 className={styles.productTitle}>Take A Look</h2>
        <div className={`${styles.productContainer}  wall-unit`}>
            <div className={styles.productDescription}>
                <h2>
                    Aurazo Wall Unit 
                </h2>
                <p> 
                    Experience the perfect blend of style and functionality with our Aurazo Wall Unit. It offers both aesthetic appeal and practical storage solutions.
                </p>
            </div>
            <div className={styles.productDisplay} style={{ height: '400px' }}>
                <p>Interactive Model</p>
                <ThreeScene />
            </div>
        </div>
    </section>
  )
}

export default product;