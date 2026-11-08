import Link from 'next/link'
import React from 'react'
import Image from "next/image";

const Navbar = () => {
  return (
    <div>
        <Link href="/" aria-label='Aurazo Home'>
        <Image src="/aurazo-wordmark.png" alt="Aurazo Logo" width={70} height={70} />
        </Link>
        <Link href="/contact">Contact</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/about">About</Link>
    </div>
  )
}

export default Navbar