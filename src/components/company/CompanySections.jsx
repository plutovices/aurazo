"use client";

import { useRef } from "react";
import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./companySections.module.css";

const applications = [
  "Lighting and household electronics",
  "Televisions, computers, routers, and communication equipment",
  "Refrigerators and other compatible appliances",
];

export function Applications() {
  return (
    <section className={styles.applications} aria-labelledby="applications-title">
      <div className={styles.applicationsInner}>
        <div className={styles.applicationsIntro}>
          <p className={styles.eyebrow}>POWER FOR EVERYDAY LIVING</p>
          <h2 id="applications-title">Energy that fits your home.</h2>
          <p>AURAZØ energy solutions serve a broad range of customers and applications, starting with the moments and essentials that make a house feel like home.</p>
        </div>
        <div className={styles.applicationList}>
          
          {/* <h3>Residential applications</h3>
          <ul>
            {applications.map((application, index) => (
              <li key={application}><span>0{index + 1}</span>{application}</li>
            ))}
          </ul> */}
        </div>
      </div>
    </section>
  );
}

export function MissionVision() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className={styles.purpose} aria-label="Our mission and vision">
      <article className={styles.purposeItem}>
        <p className={styles.eyebrow} data-scroll-reveal>OUR VISION</p>
        <h2 data-scroll-reveal style={{ "--scroll-reveal-delay": "100ms" }}>Empowering a brighter, more reliable Africa.</h2>
        <p data-scroll-reveal style={{ "--scroll-reveal-delay": "200ms" }}>To become a trusted and recognised energy solutions brand in Africa, empowering homes, businesses, and industries with reliable, innovative, and efficient power technologies.</p>
      </article>
      <article className={styles.purposeItem}>
        <p className={styles.eyebrow} data-scroll-reveal style={{ "--scroll-reveal-delay": "120ms" }}>OUR MISSION</p>
        <h2 data-scroll-reveal style={{ "--scroll-reveal-delay": "220ms" }}>Dependable power, built around people.</h2>
        <p data-scroll-reveal style={{ "--scroll-reveal-delay": "320ms" }}>To provide quality lithium battery and inverter solutions that promote dependable electricity, energy efficiency, customer satisfaction, and sustainable power management. We do this through technological innovation, high quality standards, excellent service, and lasting customer and partner relationships.</p>
      </article>
    </section>
  );
}
