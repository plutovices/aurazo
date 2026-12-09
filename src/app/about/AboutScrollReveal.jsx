"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

export default function AboutScrollReveal({ children }) {
  const rootRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll("h1, h2, h3, h4, p, li, .eyebrow, .sectionLabel, .panelKicker, .cardNumber, .heroLink, .note");
    targets.forEach((target) => target.setAttribute("data-about-reveal", ""));
    const revealAll = () => targets.forEach((target) => target.setAttribute("data-about-visible", "true"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealAll();
      setReady(true);
      return;
    }

    setReady(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-about-visible", "true");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef} className={ready ? styles.motionReady : undefined}>{children}</div>;
}
