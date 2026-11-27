"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./installation.module.css";

const trustPoints = ["On-site installation", "Careful product handling", "A real look at Aurazo in use"];

export default function Installation() {
  const carouselRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);
  const cards = ["installation-card", "delivery-card", "home-card"];

  function updateActiveCard() {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const cardWidth = carousel.clientWidth;
    setActiveCard(Math.round(carousel.scrollLeft / cardWidth));
  }

  function goToCard(index) {
    carouselRef.current?.children[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }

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

        <div className={styles.storyGrid} ref={carouselRef} onScroll={updateActiveCard}>
          <article id={cards[0]} className={`${styles.installCard} ${styles.storyCard}`}>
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

          <article id={cards[1]} className={`${styles.deliveryCard} ${styles.storyCard}`}>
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

          <article id={cards[2]} className={`${styles.homeCard} ${styles.storyCard}`}>
            <Image
              className={styles.finishedImage}
              src="/installation/aurazo-finished.PNG"
              alt="A finished Aurazo installation in a home"
              fill
              sizes="(max-width: 760px) 90vw, 34vw"
            />
            <div className={styles.finishedOverlay} />
            <div className={styles.homeCardGlow} />
            <div className={styles.homeCardCopy}>
              <span className={styles.cardLabel}>MADE FOR YOUR HOME</span>
              <h3>A system that fits the way you live.</h3>
              <p>Every home is different. We help you find the right setup for yours.</p>
            </div>
            <span className={styles.deliveryIndex} aria-hidden="true">03</span>
          </article>
        </div>

        <div className={styles.carouselDots} role="group" aria-label="Choose installation story">
          {cards.map((card, index) => (
            <button
              key={card}
              type="button"
              className={`${styles.carouselDot} ${activeCard === index ? styles.activeDot : ""}`}
              aria-label={`Show story ${index + 1}`}
              aria-current={activeCard === index ? "true" : undefined}
              onClick={() => goToCard(index)}
            />
          ))}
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
