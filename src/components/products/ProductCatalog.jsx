import Image from "next/image";
import Link from "next/link";
import styles from "../../app/products/product.module.css";

const highlights = [
  { number: "01", title: "Made for home", detail: "A considered energy storage system for everyday living." },
  { number: "02", title: "Designed to integrate", detail: "Battery and inverter solutions brought together around your home." },
  { number: "03", title: "Supported end to end", detail: "From choosing a setup to getting it installed." },
];

export default function ProductCatalog() {
  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className={styles.sectionHeading}>
        <span className={styles.eyebrow}><span /> THE AURAZO RANGE</span>
        <h2 id="catalog-title">Power, thoughtfully <span>designed.</span></h2>
        <p>Explore energy solutions made to keep your home running with confidence.</p>
      </div>

      <article className={styles.productCard}>
        <div className={styles.productCopy}>
          <span className={styles.productTag}>HOME ENERGY</span>
          <h3>Aurazo Wall Unit</h3>
          <p>A home battery and inverter solution designed to bring reliable backup power into your everyday life.</p>
          <Link className={styles.primaryButton} href="#specifications">Purchase <span aria-hidden="true">↗</span></Link>
          <div className={styles.cardMeta}><span>01</span><span>ENERGY STORAGE</span></div>
        </div>
        <div className={styles.productVisual}>
          <div className={styles.visualOrb} aria-hidden="true" />
          <Image src="/white2.png" alt="Aurazo home energy storage unit" width={790} height={1160} sizes="(max-width: 760px) 80vw, 40vw" />
          <span className={styles.visualCaption}>A calmer kind of power</span>
        </div>
      </article>

      <div className={styles.highlightGrid}>
        {highlights.map((item) => <article className={styles.highlight} key={item.number}>
          <span>{item.number}</span><h3>{item.title}</h3><p>{item.detail}</p>
        </article>)}
      </div>
    </section>
  );
}
