"use client";

import { useEffect, useRef } from "react";
import styles from "./testimonials.module.css";

const reviews = [
  {
    name: "Amara Okafor",
    role: "Homeowner",
    quote: "The Aurazo team made the whole process feel simple. Our installation was neat, and the difference in our day-to-day power has been evident.",
    skin: "#b97455",
    hair: "#382a2a",
    shirt: "#d7866b",
  },
  {
    name: "Tunde Adebayo",
    role: "Small business owner",
    quote: "I appreciated how clearly everything was explained. The system has been reliable, and the team was thoughtful from the first visit to setup.",
    skin: "#774c3d",
    hair: "#211b1b",
    shirt: "#527f9a",
  },
  {
    name: "Nneka Eze",
    role: "Aurazo customer",
    quote: "A smooth experience from start to finish. The installation was tidy, the team answered every question, and our home feels more prepared.",
    skin: "#8a5848",
    hair: "#21191b",
    shirt: "#a27ca2",
  },
  {
    name: "David Bello",
    role: "Homeowner",
    quote: "The care they put into the details stood out. We got a solution that fits our home, and the support has been excellent.",
    skin: "#bd8869",
    hair: "#40332b",
    shirt: "#568c7e",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = "true";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -36px 0px" });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.inner}>
        <div className={styles.intro} data-reveal>
          <p className={styles.eyebrow}>POWERED BY THE PEOPLE</p>
          <h2 id="testimonials-title">Why Aurazo ?</h2>
          <p className={styles.description}>
            Aurazo is a power solutions brand dedicated to providing dependable, efficient, and modern energy storage solutions through advanced lithium iron phosphate (LiFePO₄) batteries and inverter systems for many across the nation.
          </p>
        </div>

        <div className={styles.reviewGrid}>
          {reviews.map((review, index) => (
            <article className={styles.reviewCard} data-reveal style={{ "--reveal-delay": `${index * 110}ms` }} key={review.name}>
              <div className={styles.customer}>
                <div className={styles.avatar} aria-hidden="true">
                  <svg viewBox="0 0 64 64" role="presentation">
                    <circle cx="32" cy="32" r="32" fill="#e8eef4" />
                    <path d="M9 64c2-14 10-21 23-21s21 7 23 21" fill={review.shirt} />
                    <path d="M18 27c0-14 6-21 15-21 10 0 15 8 14 21l-3 9H20z" fill={review.hair} />
                    <ellipse cx="32" cy="29" rx="12" ry="15" fill={review.skin} />
                    <path d="M20 24c1-11 6-16 14-16 7 0 12 5 13 14-5-1-10-4-13-8-3 5-8 8-14 10" fill={review.hair} />
                    <circle cx="27.5" cy="29" r="1" fill="#292321" />
                    <circle cx="36.5" cy="29" r="1" fill="#292321" />
                    <path d="M29 36c2 1.5 4 1.5 6 0" fill="none" stroke="#72463e" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3>{review.name}</h3>
                  <p>{review.role}</p>
                </div>
              </div>
              <div className={styles.stars} aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote>“{review.quote}”</blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
