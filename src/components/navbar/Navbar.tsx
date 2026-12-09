'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import styles from './navbar.module.css';
import Image from 'next/image';
import { usePathname } from "next/navigation";

const links = [
  {
    id: 1,
    url: '/',
    label: 'Home'
  },
  {
    id: 2,
    url: '/products',
    label: 'Products'
  },
  {
    id: 3,
    url: '/services',
    label: 'Services'
  },
  {
    id: 4,
    url: '/about',
    label: 'About'
  },
];

const Navbar = () => {
    const pathname = usePathname();
    const isProductRoute = pathname === '/products' || pathname.startsWith('/products/');
    const isDetachedRoute = isProductRoute || pathname === '/about' || pathname.startsWith('/about/');

    // const isLightPage =
    // pathname === "/products" ||
    // pathname.startsWith("/products/") ||
    // pathname === "/contact";

// Inside Navbar component:
const [scrolled, setScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  return () => window.removeEventListener('scroll', handleScroll);
}, []);

useEffect(() => {
  if (!menuOpen) return;
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setMenuOpen(false);
  };
  window.addEventListener('keydown', closeOnEscape);
  return () => window.removeEventListener('keydown', closeOnEscape);
}, [menuOpen]);

  return (
    <div className={`${styles.navbar} ${isDetachedRoute ? styles.detached : ''} ${isProductRoute ? styles.productRoute : ''} ${scrolled ? styles.scrolled : ''
      }`}>

      <Link href="/" aria-label="Aurazo Home">
        <Image
          src={isProductRoute ? '/aurazo-wordmark.png' : '/white-logo.png'}
          alt="Aurazo Logo"
          width={isProductRoute ? 100 : 70}
          height={isProductRoute ? 35 : 21}
          className={isProductRoute ? styles.productLogo : undefined}
        />
      </Link>

      <button
        type="button"
        className={styles.menuToggle}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className={menuOpen ? styles.toggleLineOpen : ''} />
        <span className={menuOpen ? styles.toggleLineOpen : ''} />
        <span className={menuOpen ? styles.toggleLineOpen : ''} />
      </button>

      <div className={styles.links}>
        {links.map((link) => (
          <Link key={link.id} href={link.url}>
            {link.label}
          </Link>
        ))}
      </div>

      <Link
        href="/contact"
        className={styles.contactButton}
        aria-label="Contact Us"
      >
        Contact Us
      </Link>

      <nav
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {links.map((link) => (
          <Link key={link.id} href={link.url} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link href="/contact" className={styles.mobileContactButton} onClick={() => setMenuOpen(false)}>
          Contact Us
        </Link>
      </nav>

    </div>
  );
};

export default Navbar;
