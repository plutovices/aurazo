import Image from "next/image";
import styles from "./installation.module.css";

const trustPoints = ["On-site installation", "Careful product handling", "A real look at Aurazo in use"];

export default function Installation() {
  return (
    <section className={styles.section} aria-labelledby="installation-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>BUILT AROUND YOUR HOME</p>
          <h2 id="installation-title">Reliable energy starts with a thoughtful install.</h2>
          <p className={styles.introCopy}>
            From careful delivery to on-site setup, see the people and work behind every Aurazo system.
          </p>
          
        </div>

        <div className={styles.storyGrid}>
          <article className={styles.installCard}>
            <Image
              className={styles.installImage}
              src="/installation/aurazo-installation.png"
              alt="Aurazo team members reviewing an installed home energy system"
              fill
              sizes="(max-width: 760px) 100vw, 66vw"
            />
            <div className={styles.installOverlay} />
            <div className={styles.cardCopy}>
              <span className={styles.cardLabel}>ON-SITE SETUP</span>
              <h3>Installed with care. Ready for everyday.</h3>
              <p>Our team works through the details so your system is set up for your space.</p>
            </div>
            <span className={styles.imageIndex} aria-hidden="true">01</span>
          </article>

          <article className={styles.deliveryCard}>
            <div className={styles.deliveryImageWrap}>
              <Image
                className={styles.deliveryImage}
                src="/installation/aurazo-battery-delivery.png"
                alt="A solar battery being prepared for delivery"
                fill
                sizes="(max-width: 760px) 100vw, 34vw"
              />
            </div>
            <div className={styles.deliveryCopy}>
              <span className={styles.cardLabel}>CAREFUL DELIVERY</span>
              <h3>Handled with attention at every step.</h3>
              <p>From dispatch to installation, your equipment deserves care.</p>
            </div>
            <span className={styles.deliveryIndex} aria-hidden="true">02</span>
          </article>
        </div>

        <ul className={styles.trustPoints}>
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
      </div>
    </section>
  );
}
