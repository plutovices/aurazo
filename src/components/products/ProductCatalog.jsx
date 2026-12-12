"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../../app/products/product.module.css";

const products = [
  { id: "wall-unit", name: "Aurazo Wall Unit", category: "ENERGY STORAGE", description: "A home battery and inverter solution designed to bring reliable backup power into your everyday life.", image: "/stckbattery.png", imageAlt: "Aurazo home energy storage unit", caption: "A calmer kind of power" },
  { id: "tower-unit", name: "Aurazo Tower Unit", category: "HOME BACKUP", description: "A dependable home energy solution designed to keep the essentials running when you need them.", image: "/white2.png", imageAlt: "Aurazo Tower Unit product image placeholder", caption: "Power for everyday living" },
  { id: "compact-unit", name: "Aurazo Compact Unit", category: "SOLAR STORAGE", description: "A compact energy storage solution that brings flexible backup power to your home.", image: "/white2.png", imageAlt: "Aurazo Compact Unit product image placeholder", caption: "Energy, made to fit" },
];

const highlights = [
  { number: "01", title: "Made for home", detail: "A considered energy storage system for everyday living." },
  { number: "02", title: "Designed to integrate", detail: "Battery and inverter solutions brought together around your home." },
  { number: "03", title: "Supported end to end", detail: "From choosing a setup to getting it installed." },
];

export default function ProductCatalog() {
  const [activeIndex, setActiveIndex] = useState(0);
  const product = products[activeIndex];
  const goTo = (index) => setActiveIndex((index + products.length) % products.length);

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className={styles.sectionHeading}>
        <span className={styles.eyebrow}><span /> THE AURAZO RANGE</span>
        <h2 id="catalog-title">Designed for Better <span>Energy.</span></h2>
        <p>Explore energy solutions made to keep your home running with confidence.</p>
      </div>

      <div className={styles.carousel} aria-label="Product carousel">
        <button className={`${styles.carouselArrow} ${styles.previousArrow}`} type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous product"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button>
        <article className={styles.productCard} aria-live="polite">
          <div className={styles.productCopy}>
            <span className={styles.productTag}>HOME ENERGY</span>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <Link className={styles.primaryButton} href="#specifications">Purchase <span aria-hidden="true">↗</span></Link>
            <div className={styles.cardMeta}><span>{String(activeIndex + 1).padStart(2, "0")}</span><span>{product.category}</span></div>
          </div>
          <div className={styles.productVisual}>
            <div className={styles.visualOrb} aria-hidden="true" />
            {console.log("Product image:", product.image)};
            <Image src={product.image} alt={product.imageAlt} width={790} height={1160} sizes="(max-width: 760px) 80vw, 40vw" />
            <span className={styles.visualCaption}>{product.caption}</span>
          </div>
        </article>
        <button className={`${styles.carouselArrow} ${styles.nextArrow}`} type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next product"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>
      </div>

      <nav className={styles.carouselDots} aria-label="Choose a product">
        {products.map((item, index) => <button key={item.id} type="button" className={`${styles.carouselDot} ${index === activeIndex ? styles.activeDot : ""}`} aria-label={`Show ${item.name}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => goTo(index)} />)}
      </nav>

      <div className={styles.highlightGrid}>
        {highlights.map((item) => <article className={styles.highlight} key={item.number}>
          <div className={styles.highlightCopy}><span>{item.number}</span><h3>{item.title}</h3><p>{item.detail}</p></div>
          <Image className={styles.highlightImage} src="/white2.png" alt="" aria-hidden="true" width={260} height={380} />
        </article>)}
      </div>
    </section>
  );
}
