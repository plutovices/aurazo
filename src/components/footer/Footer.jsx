import React from 'react'
import styles from './footer.module.css';
import Image from 'next/image';

const Footer = () => {
  return (
    <div className={styles.container}>
        <div> © 2026 Aurazo. All rights reserved.</div>
        <div className= {styles.socials}>
           <Image src="/f.png" width={20} height={20} alt=""/>
           <Image src="/t.png" width={20} height={20} alt=""/>
           <Image src="/w.png" width={20} height={20} alt=""/>
        </div>
    </div>
    
  )
}

export default Footer