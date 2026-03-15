'use client';

import styles from './Contact.module.css';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.contactContainer}>
        <div className={styles.contactHeader}>
          <span className={styles.contactLabel}>Get In Touch</span>
          <h2 className={styles.contactTitle}>Contact Us</h2>
          <p className={styles.contactSubtitle}>
            Have a question, want to make a reservation, or order online? Reach out to us!
          </p>
        </div>

        <div className={styles.contactGrid}>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.contactFormRow}>
              <div className={styles.contactFormGroup}>
                <label htmlFor="contact-name" className={styles.contactFormLabel}>
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  className={styles.contactFormInput}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className={styles.contactFormGroup}>
                <label htmlFor="contact-email" className={styles.contactFormLabel}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="contact-email"
                  className={styles.contactFormInput}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>
            <div className={styles.contactFormGroup}>
              <label htmlFor="contact-phone" className={styles.contactFormLabel}>
                Phone Number
              </label>
              <input
                type="tel"
                id="contact-phone"
                className={styles.contactFormInput}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className={styles.contactFormGroup}>
              <label htmlFor="contact-message" className={styles.contactFormLabel}>
                Message
              </label>
              <textarea
                id="contact-message"
                className={styles.contactFormTextarea}
                placeholder="Tell us about your reservation, question, or feedback..."
                required
              />
            </div>
            <button type="submit" className={styles.contactFormSubmit}>
              Send Message ✉️
            </button>
          </form>

          <div className={styles.contactSide}>
            <div className={styles.contactCallCard}>
              <span className={styles.contactCallIcon}>📞</span>
              <h3 className={styles.contactCallTitle}>Prefer to Call?</h3>
              <p className={styles.contactCallText}>
                We&apos;re happy to help you over the phone for reservations or orders.
              </p>
              <a href="tel:+16189220634" className={styles.contactCallBtn}>
                📱 +1 (618) 922-0634
              </a>
            </div>

            <div className={styles.contactInfoCard}>
              <div className={styles.contactInfoItem}>
                <span className={styles.contactInfoIcon}>📍</span>
                <div>
                  <div className={styles.contactInfoLabel}>Address</div>
                  <div className={styles.contactInfoValue}>
                    601 N Main St, Caseyville, IL 62232
                  </div>
                </div>
              </div>
              <div className={styles.contactInfoItem}>
                <span className={styles.contactInfoIcon}>🕐</span>
                <div>
                  <div className={styles.contactInfoLabel}>Hours</div>
                  <div className={styles.contactInfoValue}>
                    Mon–Thu: 11 AM – 9 PM<br />
                    Fri–Sat: 11 AM – 10 PM<br />
                    Sun: 11 AM – 9 PM
                  </div>
                </div>
              </div>
              <div className={styles.contactInfoItem}>
                <span className={styles.contactInfoIcon}>🌐</span>
                <div>
                  <div className={styles.contactInfoLabel}>Website</div>
                  <div className={styles.contactInfoValue}>tres-caminos.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
