
'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import styles from './navbar.module.css';
import Image from 'next/image';

const links = [
  {
    id: 1,
    url: '/',
    label: 'Home'
  },
  {
    id: 2,
    url: '/company',
    label: 'Company'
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

// Inside Navbar component:
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 30);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  return () => window.removeEventListener('scroll', handleScroll);
}, []);

  return (
    <div className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>

      <Link href="/" aria-label="Aurazo Home">
        <Image
          src="/white-logo.png"
          alt="Aurazo Logo"
          width={70}
          height={20}
        />
      </Link>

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

    </div>
  );
};

export default Navbar;
