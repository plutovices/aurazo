import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={`site-background ${styles.container}`} >
      <section className={styles.hero}>

         <div className={styles.bubbleOne}></div>
         <div className={styles.bubbleTwo}></div>
         <div className={styles.bubbleThree}></div>
       
         <div className={styles.heroContent}>
           <h1 className={styles.heroTitle}>Welcome to Aurazo</h1>
           <p className={styles.heroDescription}>
             Discover the future of web development with our cutting-edge solutions.
           </p>
         </div>
       
         <div className={styles.heroImage}>
           <Image
             src="/white-aurazo.png"
             alt="Hero Image"
             width={290}
             height={400}
           />
         </div>

    </section>
    </div>
            
  );
}
