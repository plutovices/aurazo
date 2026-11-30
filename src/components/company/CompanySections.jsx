"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./companySections.module.css";

const applications = [
  {
    title: "Lighting and household electronics",
    description: "Keep everyday essentials and home electronics supported by dependable backup power.",
    image: "/images/applications/home-energy-system.png",
    alt: "Aurazo home energy system installed with inverter and battery units",
  },
  {
    title: "Televisions, computers, routers, and communication equipment",
    description: "Stay connected and keep your essential devices running through power interruptions.",
    image: "/images/applications/household-appliances.PNG",
    alt: "Refrigerator and household appliances in a modern kitchen",
  },
  {
    title: "Refrigerators and other compatible appliances",
    description: "A compact Aurazo battery solution for compatible appliances and daily home use.",
    image: "/images/applications/aurazo-battery.png",
    alt: "Aurazo battery unit for home energy storage",
  },
];

export function Applications() {
  const [activeApplication, setActiveApplication] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStart = useRef(null);
  const application = applications[activeApplication];

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveApplication((current) => (current + 1) % applications.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeApplication, isPaused]);

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;
    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    setActiveApplication((current) =>
      (current + (deltaX < 0 ? 1 : -1) + applications.length) % applications.length,
    );
  };

  return (
    <section className={styles.applications} aria-labelledby="applications-title">
      <div className={styles.applicationsInner}>
        <div className={styles.applicationsIntro}>
          <p className={styles.eyebrow}>POWER FOR EVERYDAY LIVING</p>
          <h2 id="applications-title">Energy that fits your home.</h2>
          <p>AURAZØ energy solutions serve a broad range of customers and applications, starting with the moments and essentials that make a house feel like home.</p>
        </div>
        <div
          className={styles.applicationList}
          role="region"
          aria-roledescription="carousel"
          aria-label="Residential applications"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStart.current = null; }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
          }}
        >
          <Image
            key={application.image}
            className={styles.applicationImage}
            src={application.image}
            alt={application.alt}
            fill
            sizes="(max-width: 720px) 100vw, 45vw"
          />
          <div className={styles.applicationGradient} />
          <div className={styles.applicationContent} aria-live="polite">
            {/* <span className={styles.applicationCount}>0{activeApplication + 1} / 0{applications.length}</span> */}
            <h3>{application.title}</h3>
            <p>{application.description}</p>
          </div>
          <div className={styles.applicationDots} aria-label="Choose an application">
            {applications.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={index === activeApplication ? styles.applicationDotActive : styles.applicationDot}
                onClick={() => setActiveApplication(index)}
                aria-label={`Show application ${index + 1}: ${item.title}`}
                aria-current={index === activeApplication ? "true" : undefined}
              />
            ))}
          </div>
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
