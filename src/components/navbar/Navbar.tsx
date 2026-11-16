import Link from 'next/link'
import React from 'react';
import styles from './navbar.module.css';
import Image from "next/image";

const links = [
  {
    id: 1,
     url: "/",
     label: "Home" 
   },
  { 
    id: 2,
    url: "/company",
    label: "Company" 
   },
  { 
    id: 3,
    url: "/services",
    label: "Services"
  },
  { 
    id: 4,
    url: "/about",
    label: "About" 
  },
];

const Navbar = () => {
  return (
    <div className={styles.navbar}>
        <Link href="/" aria-label='Aurazo Home'>
        <Image src="/aurazo-wordmark.png" alt="Aurazo Logo" width={70} height={25} />
        </Link>
        <div className={styles.links}>
          {links.map((link) => (
            <Link key={link.id} href={link.url}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/contact" aria-label='Contact Us'>
          <button className={styles.contactButton}>Contact Us</button>
        </Link>
    </div>
  )
}

export default Navbar