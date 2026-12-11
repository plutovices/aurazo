import Link from "next/link";
import AboutScrollReveal from "./AboutScrollReveal";
import styles from "./about.module.css";

const batteryBenefits = [
  {
    title: "Long cycle life",
    detail: "LiFePO₄ technology can support many charge and discharge cycles when used within the manufacturer's specified conditions.",
  },
  {
    title: "Enhanced safety",
    detail: "Lithium iron phosphate chemistry offers good thermal and chemical stability compared with several other lithium-ion chemistries.",
  },
  {
    title: "High energy efficiency",
    detail: "Suitable battery systems can store and deliver energy efficiently, helping reduce energy losses.",
  },
  {
    title: "Low maintenance",
    detail: "Lithium battery systems generally require less routine maintenance than traditional lead-acid batteries.",
  },
  {
    title: "Compact design",
    detail: "High usable energy capacity relative to size can support space-efficient installations.",
  },
  {
    title: "Intelligent battery management",
    detail: "Where equipped with a BMS, the battery can monitor operating conditions and protect against specified electrical and temperature limits.",
  },
];

const applications = [
  { number: 2, title: "Televisions, computers, routers, and communication equipment" },
  { number: 3, title: "Refrigerators and other compatible appliances" },
  { number: 5, title: "Offices, shops, and commercial establishments" },
  { number: 6, title: "Solar energy storage and selected small industrial applications" },
];

export const metadata = {
  title: "About Aurazo | Powering Possibilities",
  description: "Learn about AURAZO, our lithium battery and inverter solutions, and our vision for dependable energy across Africa.",
};

export default function AboutPage() {
  return (
    <AboutScrollReveal>
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <span className={styles.eyebrow}><span /> AURAZO NIGERIA</span>
        <h1 id="about-title">Powering possibilities.<br /><span>Energising the future.</span></h1>
        <p>A lithium battery and inverter brand by AURAZO Nigeria.</p>
        <Link className={styles.heroLink} href="/products">Explore our products <span aria-hidden="true">↗</span></Link>
        <div className={styles.heroMark} aria-hidden="true">AØ</div>
      </section>

      <section className={styles.intro} aria-labelledby="intro-title">
        <div className={styles.sectionLabel}> ABOUT AURAZO</div>
        <div className={styles.introContent}>
          <h2 id="intro-title">Dependable energy, designed for real life.</h2>
          <div className={styles.introCopy}>
            <p>AURAZO is a power solutions brand owned by AURAZO Nigeria, dedicated to providing dependable, efficient, and modern energy storage through advanced lithium iron phosphate (LiFePO₄) batteries and inverter systems.</p>
            <p>Established with a vision to support reliable and sustainable power access, AURAZO is committed to solutions that meet the growing electricity needs of homes, businesses, and industries.</p>
            <p>We bring modern battery technology, intelligent power conversion, and practical energy storage together to help customers manage power interruptions and improve energy reliability. Our goal is to make efficient, durable, and user-friendly power solutions more accessible in Nigeria and beyond.</p>
          </div>
        </div>
      </section>

      <section className={styles.purpose} aria-label="Our vision and mission">
        <article className={styles.purposeCard}>
          <span className={styles.cardNumber}>02 / OUR VISION</span>
          <h2>Empowering a brighter, more reliable Africa.</h2>
          <p>To become a trusted and recognised energy solutions brand in Africa, empowering homes, businesses, and industries with reliable, innovative, and efficient power technologies.</p>
        </article>
        <article className={`${styles.purposeCard} ${styles.missionCard}`}>
          <span className={styles.cardNumber}>03 / OUR MISSION</span>
          <h2>Dependable power, built around people.</h2>
          <p>To provide quality lithium battery and inverter solutions that promote dependable electricity, energy efficiency, customer satisfaction, and sustainable power management.</p>
          <p>We work toward this through technological innovation, high product quality standards, excellent customer service, and lasting relationships with customers and business partners.</p>
        </article>
      </section>

      <section className={styles.products} aria-labelledby="products-title">
        <div className={styles.productsHeading}>
          <span className={styles.eyebrow}><span /> OUR PRODUCTS</span>
          <h2 id="products-title">Built around better energy storage.</h2>
          <p>AURAZO specialises in lithium iron phosphate batteries and inverter systems for a wide range of energy storage and backup power applications.</p>
        </div>

        <article className={styles.batteryPanel}>
          <div className={styles.panelIntro}>
            {/* <span className={styles.panelIndex}>A</span> */}
            <div>
              <span className={styles.panelKicker}>ENERGY STORAGE</span>
              <h3>AURAZO LiFePO₄ batteries</h3>
              <p>Designed to provide dependable energy storage for residential, commercial, and selected industrial applications.</p>
            </div>
          </div>
          <div className={styles.benefitGrid}>
            {batteryBenefits.map((benefit, index) => (
              <article className={styles.benefit} key={benefit.title}>
                {/* <span>{String(index + 1).padStart(2, "0")}</span> */}
                <h4>{benefit.title}</h4>
                <p>{benefit.detail}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>AURAZO batteries are intended to support dependable backup power and energy storage when appropriately sized and installed.</p>
        </article>

        <article className={styles.inverterPanel}>
          <div className={styles.inverterCopy}>
            {/* <span className={styles.panelIndex}>B</span> */}
            <div>
              <span className={styles.panelKicker}>POWER CONVERSION</span>
              <h3>AURAZO inverter systems</h3>
              <p>Designed to convert stored battery energy into usable electrical power for compatible appliances and equipment.</p>
            </div>
          </div>
          <div className={styles.inverterDetails}>
            <p>Depending on the model and configuration, applications may include:</p>
            <ul>
              <li>Residential backup power</li>
              <li>Offices, shops, and commercial establishments</li>
              <li>Solar energy storage systems</li>
              <li>Small enterprises and selected industrial applications</li>
              <li>Essential electrical loads requiring backup power</li>
            </ul>
            <p className={styles.note}>Features vary by model and may include pure sine wave output, solar charging compatibility, battery monitoring, and multiple operating modes. Check individual model specifications to confirm compatibility, capacity, and available features.</p>
          </div>
        </article>
      </section>

      <section className={styles.applications} aria-labelledby="applications-title">
        <div className={styles.applicationsHeading}>
          <span className={styles.eyebrow}><span /> OUR APPLICATIONS</span>
          <h2 id="applications-title">Power for the things that matter.</h2>
          <p>AURAZO energy solutions are intended to serve a broad range of customers and applications.</p>
        </div>
        {/* <div className={styles.applicationGrid}>
          {applications.map((application) => (
            <article className={styles.applicationCard} key={application.number}>
              <span>{String(application.number).padStart(2, "0")}</span>
              <h3>{application.title}</h3>
              <img className={styles.applicationImage} src="/stckbattery.png" alt="" aria-hidden="true" />
              <i aria-hidden="true">↗</i>
            </article>
          ))}
        </div> */}
      </section>
    </main>
    </AboutScrollReveal>
  );
}
