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
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            
            <h1 className={styles.heroTitle}>
              Power your home.<br />
              <span>Own your energy.</span>
            </h1>
            <p className={styles.heroDescription}>
              Meet a smarter way to keep the essentials running, with Aurazo battery and inverter solutions designed around your home.
            </p>

            <div className={styles.ctas}>
              <Link href="#product-viewer" className={styles.primary}>
                Explore our products <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/contact" className={styles.secondary}>
                Talk to our team
              </Link>
            </div>

            <div className={styles.heroFootnote}>
              <span className={styles.footnoteLine} />
              Reliable power, thoughtfully designed.
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualRing} aria-hidden="true" />
            <div className={styles.visualGlow} aria-hidden="true" />
            <div className={styles.heroImageWrap}>
              <Image
                className={styles.heroImage}
                src="/white-aurazo.png"
                alt="Aurazo home battery storage system"
                width={790}
                height={1160}
                priority
                sizes="(max-width: 760px) 75vw, 42vw"
              />
            </div>
            <div className={styles.visualCaption}>
              <span className={styles.captionIcon} aria-hidden="true">✦</span>
              <span><strong>AURAZO</strong><small>ENERGY STORAGE</small></span>
            </div>
            <div className={styles.visualIndex} aria-hidden="true">01 <span /> HOME ENERGY</div>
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
