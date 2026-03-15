import styles from './Location.module.css';

export default function Location() {
  return (
    <section id="location" className={styles.location}>
      <div className={styles.locationContainer}>
        <div className={styles.locationHeader}>
          <span className={styles.locationLabel}>Find Us</span>
          <h2 className={styles.locationTitle}>Our Location</h2>
          <p className={styles.locationSubtitle}>
            Visit us for dine-in or call ahead for pickup — we&apos;re easy to find!
          </p>
        </div>

        <div className={styles.locationGrid}>
          <div className={styles.locationInfo}>
            <div className={styles.locationCard}>
              <span className={styles.locationCardIcon}>📍</span>
              <div className={styles.locationCardLabel}>Address</div>
              <div className={styles.locationCardValue}>
                601 N Main St<br />
                Caseyville, IL 62232
              </div>
            </div>

            <div className={styles.locationCard}>
              <span className={styles.locationCardIcon}>📞</span>
              <div className={styles.locationCardLabel}>Phone</div>
              <div className={styles.locationCardValue}>
                <a href="tel:+16189220634" className={styles.locationCardLink}>
                  +1 (618) 922-0634
                </a>
              </div>
            </div>

            <div className={styles.locationCard}>
              <span className={styles.locationCardIcon}>🕐</span>
              <div className={styles.locationCardLabel}>Business Hours</div>
              <div className={styles.locationHours}>
                <div className={styles.locationHoursRow}>
                  <span className={styles.locationHoursDay}>Mon – Thu</span>
                  <span className={styles.locationHoursTime}>11:00 AM – 9:00 PM</span>
                </div>
                <div className={styles.locationHoursRow}>
                  <span className={styles.locationHoursDay}>Fri – Sat</span>
                  <span className={styles.locationHoursTime}>11:00 AM – 10:00 PM</span>
                </div>
                <div className={styles.locationHoursRow}>
                  <span className={styles.locationHoursDay}>Sunday</span>
                  <span className={styles.locationHoursTime}>11:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.locationMap}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d99717.8769613159!2d-90.01739749882407!3d38.644657261628815!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87d8aab7b6ef7063%3A0xede89f4a7b517701!2sTres%20Caminos%20Mexican%20Restaurant!5e0!3m2!1sen!2sin!4v1773555300946!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
