import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={`site-background ${styles.container}`} >
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to Aurazo</h1>
          <p className={styles.heroDescription}>
            Discover the future of web development with our cutting-edge solutions.
          </p>
          
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/Battery-front.png"
            alt="Hero Image"
            width={290}
            height={400}
          />
        </div>
      </section>
    </div>
            
  );
}
