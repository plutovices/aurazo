'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [status, setStatus] = useState('');
  const topicRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get('topic');
    if (topic && topicRef.current) topicRef.current.value = topic;
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      'Hello Aurazo, I would like to make an enquiry.',
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `Phone: ${form.get('phone') || 'Not provided'}`,
      `Company: ${form.get('company') || 'Not provided'}`,
      `Enquiry: ${form.get('topic')}`,
      `Message: ${form.get('message')}`,
    ].join('\n');

    window.open(`https://wa.me/2347036082407?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setStatus('Your enquiry is ready in WhatsApp. Review it there and press send to reach our team.');
  }

  return (
    <main className={styles.contactPage}>
      <div className={styles.contactLayout}>
        <section className={styles.intro} aria-labelledby="contact-title">
          <span className={styles.eyebrow}><span /> TALK TO AURAZO</span>
          <h1 id="contact-title">Contact us</h1>
          <p className={styles.lead}>Tell us what you need. Our team can help you find the right battery and inverter solution for your home or business.</p>
          <div className={styles.directContact}>
            <span>Prefer to speak with us?</span>
            <a href="tel:+2347036082407">+234 (0) 703 608 2407</a>
            <small>Lagos, Nigeria</small>
          </div>
        </section>

        <section className={styles.formCard} id="enquiry" aria-label="Send an enquiry">
          <form onSubmit={handleSubmit}>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span>Full name</span>
                <input autoComplete="name" name="name" placeholder="Enter your full name" required />
              </label>
              <label className={styles.field}>
                <span>Email address</span>
                <input autoComplete="email" type="email" name="email" placeholder="Enter your email" required />
              </label>
            </div>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span>Phone number <small>(optional)</small></span>
                <input autoComplete="tel" type="tel" name="phone" placeholder="Enter your phone number" />
              </label>
              <label className={styles.field}>
                <span>Company name <small>(optional)</small></span>
                <input autoComplete="organization" name="company" placeholder="Enter your company name" />
              </label>
            </div>
            <label className={styles.field}>
              <span>What can we help with?</span>
              <select ref={topicRef} name="topic" defaultValue="" required>
                <option value="" disabled>Select an enquiry type</option>
                <option>Product information</option>
                <option>Installation and setup</option>
                <option>System consultation</option>
                <option>After-sales support</option>
                <option>Partnership or other enquiry</option>
              </select>
            </label>
            <label className={styles.field}>
              <span>Your message</span>
              <textarea name="message" placeholder="Tell us a little about what you need" rows={4} required />
            </label>
            <button className={styles.submitButton} type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
            <p className={styles.formNote} aria-live="polite">{status || 'Your message will open in WhatsApp so you can review and send it to our team.'}</p>
          </form>
        </section>
      </div>

      <section className={styles.bottomCta} aria-labelledby="contact-cta-title">
        <div className={styles.ctaCopy}>
          <span>POWERING POSSIBILITIES</span>
          <h2 id="contact-cta-title">Let’s build a more reliable energy future.</h2>
          <p>From a home backup system to a business installation, Aurazo is ready to help you take the next step.</p>
          <div className={styles.ctaActions}>
            <a className={styles.ctaPrimary} href="https://wa.me/2347036082407" target="_blank" rel="noreferrer">Chat with our team <span aria-hidden="true">↗</span></a>
            <a className={styles.ctaSecondary} href="tel:+2347036082407">Call +234 (0) 703 608 2407</a>
          </div>
        </div>
        <div className={styles.ctaMark} aria-hidden="true">AURAZO</div>
        <div className={styles.ctaFooter}><span>Reliable energy. A brighter future.</span><span>Made for homes and businesses across Nigeria.</span></div>
      </section>
    </main>
  );
}
