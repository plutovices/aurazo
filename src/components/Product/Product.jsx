import React from 'react'
import styles from "./product.module.css"

const product = () => {
  return (
    <section>
        <div className={`${styles.productContainer} glass glass-medium glass-hover`}>
            <div className={styles.productDescription}>
                <h2>
                    Aurazo Wall Unit 
                </h2>
                <p> 
                    Experience the perfect blend of style and functionality with our Aurazo Wall Unit. Designed to complement any modern space, it offers both aesthetic appeal and practical storage solutions.
                </p>
            </div>
            <div className="product-display"></div>
        </div>
    </section>
  )
}

export default product;