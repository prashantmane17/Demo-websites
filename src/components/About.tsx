import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutContainer}>
        <div style={{ position: 'relative' }}>
          <div className={styles.aboutImage}>
            <Image
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweo5-Dt_bEeljPWaFAFWgr934IjHfJ97a3WBEQuFVDbyQaEkOQoWVNNLN4OHA-9IPmG8dASx2lR-rYHXLjUwlz53_CxPAKy955mgbwANzjtbQxkTafsEpoU3P11bIL77G-EBPPsbuw=s1016-k-no"
              alt="Authentic Mexican food at Tres Caminos"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.aboutImageDecor} />
        </div>

        <div className={styles.aboutContent}>
          <span className={styles.aboutLabel}>Our Story</span>
          <h2 className={styles.aboutTitle}>
            Authentic Mexican <span className={styles.aboutTitleAccent}>Cuisine</span> Made
            With Love
          </h2>
          <p className={styles.aboutText}>
            Welcome to Tres Caminos — your home for authentic Mexican food in the
            Collinsville and Caseyville, Illinois area. We&apos;re known for our generous
            portions, vibrant atmosphere, and recipes passed down through generations.
          </p>
          <p className={styles.aboutText}>
            From our famous Nachos Locos to our handcrafted Margaritas, every dish is
            prepared with the freshest ingredients and served with warmth. Whether you&apos;re
            craving sizzling fajitas, hearty burritos, or crispy chimichangas, we bring
            the flavors of Mexico straight to your table.
          </p>

          <div className={styles.aboutFeatures}>
            <div className={styles.aboutFeature}>
              <span className={styles.aboutFeatureIcon}>🌶️</span>
              <span className={styles.aboutFeatureText}>Fresh Ingredients</span>
            </div>
            <div className={styles.aboutFeature}>
              <span className={styles.aboutFeatureIcon}>👨‍🍳</span>
              <span className={styles.aboutFeatureText}>Authentic Recipes</span>
            </div>
            <div className={styles.aboutFeature}>
              <span className={styles.aboutFeatureIcon}>🍹</span>
              <span className={styles.aboutFeatureText}>Handcrafted Drinks</span>
            </div>
            <div className={styles.aboutFeature}>
              <span className={styles.aboutFeatureIcon}>❤️</span>
              <span className={styles.aboutFeatureText}>Family Owned</span>
            </div>
          </div>

          <div className={styles.aboutStats}>
            <div className={styles.aboutStat}>
              <div className={styles.aboutStatNumber}>2,000+</div>
              <div className={styles.aboutStatLabel}>Happy Reviews</div>
            </div>
            <div className={styles.aboutStat}>
              <div className={styles.aboutStatNumber}>4.6★</div>
              <div className={styles.aboutStatLabel}>Google Rating</div>
            </div>
            <div className={styles.aboutStat}>
              <div className={styles.aboutStatNumber}>50+</div>
              <div className={styles.aboutStatLabel}>Menu Items</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
