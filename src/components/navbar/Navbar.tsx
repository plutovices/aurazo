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
const [servicesOpen, setServicesOpen] = useState(false);
const serviceLinks = [
  { label: 'Installation & setup', href: '/contact?topic=Installation%20and%20setup#enquiry' },
  { label: 'System consultation', href: '/contact?topic=System%20consultation#enquiry' },
  { label: 'After-sales support', href: '/contact?topic=After-sales%20support#enquiry' },
];

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  return () => window.removeEventListener('scroll', handleScroll);
}, []);

useEffect(() => {
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setMenuOpen(false);
      setServicesOpen(false);
    }
  };
  window.addEventListener('keydown', closeOnEscape);
  return () => window.removeEventListener('keydown', closeOnEscape);
}, []);

useEffect(() => {
  setMenuOpen(false);
  setServicesOpen(false);
}, [pathname]);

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
        {links.slice(0, 2).map((link) => (
          <Link key={link.id} href={link.url}>{link.label}</Link>
        ))}
        <div className={styles.serviceMenu}>
          <button type="button" className={styles.serviceToggle} aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>
            Services 
          </button>
          {servicesOpen && <div className={styles.serviceDropdown}>
            {serviceLinks.map((item) => <Link key={item.label} href={item.href} onClick={() => setServicesOpen(false)}>{item.label}</Link>)}
          </div>}
        </div>
        <Link href="/about">About</Link>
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
        {links.slice(0, 2).map((link) => (
          <Link key={link.id} href={link.url} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <button type="button" className={styles.mobileServiceToggle} aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)}>
          Services <span aria-hidden="true">⌄</span>
        </button>
        {servicesOpen && <div className={styles.mobileServiceLinks}>
          {serviceLinks.map((item) => <Link key={item.label} href={item.href} onClick={() => { setMenuOpen(false); setServicesOpen(false); }}>{item.label}</Link>)}
        </div>}
        <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link href="/contact" className={styles.mobileContactButton} onClick={() => setMenuOpen(false)}>
          Contact Us
        </Link>
      </nav>

    </div>
  );
};

export default Navbar;
