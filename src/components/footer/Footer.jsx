"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.css";

const navigation = [
  { title: "Explore", links: [{ label: "Products", href: "/products" }, { label: "Services", href: "/contact#enquiry" }, { label: "Applications", href: "/#applications" }] },
  { title: "Company", links: [{ label: "About Aurazo", href: "/about" }, { label: "Our vision", href: "/#vision" }, { label: "Contact", href: "tel:+2347036082407" }] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.brandColumn}>
          <Link href="/" aria-label="Aurazo home" className={styles.logoLink}>
            <Image src="/aurazo-wordmark.png" width={170} height={55} alt="Aurazo" className={styles.logo} />
          </Link>
          <p>Powering possibilities with dependable energy solutions for homes and businesses.</p>
        </div>

        {navigation.map((column) => (
          <nav className={styles.linkColumn} aria-label={column.title} key={column.title}>
            <h2>{column.title}</h2>
            {column.links.map((link) => <Link href={link.href} key={link.label}>{link.label}</Link>)}
          </nav>
        ))}

        <div className={styles.contactColumn}>
          <h2>Get in touch</h2>
          <address>43, Kola Amodu Crescent<br />Magodo GRA Phase 2<br />Ikeja, Lagos, Nigeria</address>
          <a href="tel:+2347036082407">+234 (0) 703 608 2407</a>
          <div className={styles.socials} aria-label="Social media">
            <span aria-label="Facebook" role="img"><Image src="/f.png" width={20} height={20} alt="" /></span>
            <span aria-label="X" role="img"><Image src="/t.png" width={20} height={20} alt="" /></span>
            <a href="https://wa.me/2347036082407" aria-label="Message Aurazo on WhatsApp"><Image src="/w.png" width={20} height={20} alt="" /></a>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span>© 2026 Aurazo Energy Solutions. All rights reserved.</span>
        <span>Reliable energy. A brighter future.</span>
      </div>
    </footer>
  );
}
