import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import Product from "../components/Product/Product"; 
import ProductHighlights from "../components/ProductHighlights/ProductHighlights";
import Installation from "../components/installation/installation";
import Testimonials from "../components/testimonials/Testimonials";
import { Applications, MissionVision } from "../components/company/CompanySections";

export default function Home() {
  return (
    <>
    
    <div className={`site-background ${styles.container}`}>
      <section className={styles.hero}>
        {/* Floating bubbles (decorative) */}
        <div className={styles.bubbleOne} aria-hidden="true" />
        <div className={styles.bubbleTwo} aria-hidden="true" />
        <div className={styles.bubbleThree} aria-hidden="true" />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to Aurazo</h1>
          <p className={styles.heroDescription}> 
            Powering Possibilities. Energizing the Future.
          </p>

          <div className={styles.ctas}>
            <Link href="#" className={styles.secondary}>
              Purchase now
            </Link>
            <Link href="#" className={styles.primary}>
              Learn more
            </Link>
          </div>
        </div>

        {/* Product image, pinned to the bottom and cropped at ~92% of its height */}
        <div className={styles.heroImageWrap}>
          <div className={styles.heroImage}>
            <Image
              src="/white-aurazo.png"
              alt="Aurazo product preview"
              width={290}
              height={400}
              priority
            />
          </div>
        </div>
      </section>
    </div>

    <Product />
    <ProductHighlights />
    <div id="applications"><Applications /></div>
    <Installation />
    <Testimonials />
    <div id="vision"><MissionVision /></div>
    </>
  );
}
