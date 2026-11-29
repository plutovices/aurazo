import styles from "./productHighlights.module.css";

const highlights = [
  "Fast delivery",
  "2-year warranty",
  "Enhanced safety",
  "Intelligent battery system",
  "Compact design",
  "Long cycle life",
];

export default function ProductHighlights() {
  return (
    <section className={styles.belt} aria-label="Aurazo product and service highlights">
      <p className={styles.screenReaderOnly}>{highlights.join(". ")}</p>
      <div className={styles.viewport}>
        <div className={styles.track} aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul className={styles.group} key={copy}>
              {highlights.map((highlight) => (
                <li className={styles.item} key={highlight}>
                  <span className={styles.spark} />
                  {highlight}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
