"use client";

import { useState } from "react";
import styles from "./product.module.css";
import WallUnitScene from "../ThreeScene/ThreeScene";

const products = [
  {
    id: "wall-unit",
    name: "Aurazo Wall Unit",
    description:
      "Experience the perfect blend of style and functionality with our Aurazo Wall Unit. It offers both aesthetic appeal and practical storage solutions.",
    Scene: WallUnitScene,
  },
  {
    id: "wall-unit-copy",
    name: "Aurazo Test Copy",
    description:
      "Experience the perfect blend of style and functionality with our Aurazo Wall Unit. It offers both aesthetic appeal and practical storage solutions.",
    Scene: WallUnitScene,
  },
];

export default function Product() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleProducts = products.length > 1;

  const nextProduct = () => {
    setActiveIndex((current) => (current + 1) % products.length);
  };

  const previousProduct = () => {
    setActiveIndex((current) => (current - 1 + products.length) % products.length);
  };

  return (
    <section className={styles.productSection} id="product-viewer" aria-label="Aurazo products">
      <h2 className={styles.productTitle}>Take A Look</h2>

      <div className={styles.carouselViewport}>
        <div
          className={styles.carouselTrack}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {products.map((product, index) => {
            const Scene = product.Scene;

            return (
              <article className={styles.productSlide} key={product.id} aria-hidden={index !== activeIndex}>
                <div className={styles.productDescription}>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className={styles.buyButton}>
                    <a href="https://wa.me/2347036082407"  aria-label={`Buy ${product.name} on WhatsApp`}>
                      Buy Now
                    </a>
                  </div>
                </div>

                <div className={styles.productDisplay}>
                  <span className={styles.displayLabel}>Interactive Model</span>
                  {index === activeIndex && <Scene />}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <nav className={styles.carouselNavigation} aria-label="Product carousel controls">
        <button type="button" onClick={previousProduct} disabled={!hasMultipleProducts} aria-label="Previous product">
          Previous
        </button>
        <span aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={nextProduct} disabled={!hasMultipleProducts} aria-label="Next product">
          Next
        </button>
      </nav>
    </section>
  );
}
