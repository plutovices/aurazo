import React from 'react'
import styles from "./product.module.css"
import ThreeScene from '../ThreeScene/ThreeScene'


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
                    Experience the perfect blend of style and functionality with our Aurazo Wall Unit. It offers both aesthetic appeal and practical storage solutions.
                </p>
            </div>
            <div className="product-display" style={{ height: '500px' }}>
                <ThreeScene />
            </div>
        </div>
    </section>
  )
}

export default product;