import styles from "../../app/products/product.module.css";

const details = [
  { label: "System", value: "Aurazo Wall Unit" },
  { label: "Designed for", value: "Home energy storage" },
  { label: "Power setup", value: "Battery and inverter solutions" },
  { label: "Installation", value: "Home installation support" },
];

const inclusions = ["Home energy storage", "Inverter solutions", "Installation support"];

export default function ProductSpecifications() {
  return (
    <section className={styles.specifications} id="specifications" aria-labelledby="spec-title">
      <div className={styles.specIntro}>
        <span className={styles.eyebrow}><span /> SYSTEM OVERVIEW</span>
        <h2 id="spec-title">The details, <span>made simple.</span></h2>
        <p>Get to know the Aurazo home energy system and the support that comes with bringing it home.</p>
        <a className={styles.textLink} href="https://wa.me/2347036082407">Talk to our team <span aria-hidden="true">↗</span></a>
      </div>
      <div className={styles.specPanels}>
        <div className={styles.specPanel}>
          <div className={styles.panelHeader}><span>01</span><h3>System overview</h3></div>
          <dl>{details.map((item) => <div className={styles.specRow} key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </div>
        {/* <div className={styles.specPanel}>
          <div className={styles.panelHeader}><span>02</span><h3>Built around your home</h3></div>
          <ul className={styles.inclusionList}>{inclusions.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul>
          <p className={styles.specNote}>The right setup depends on your home. Our team can help you find the best fit.</p>
        </div> */}
      </div>
    </section>
  );
}
