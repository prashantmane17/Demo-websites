import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroBg}>
        <Image
          src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwerXMWXYdcHQnkT82r-GxRw38k2EWScngmioIE-Zbn1mBwaqGQh2T9msBq2s1KptqBG1qUTXDkUvNM_rih94Xw8fiseZeE9c-YxKAtbHNmzODYA2g_QVLvxM_q59uyKSMZeURhj4=s1354-k-no"
          alt="Tres Caminos Mexican Restaurant exterior"
          fill
          priority
          sizes="100vw"
          quality={85}
        />
      </div>
      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <span className={styles.heroLabel}>Authentic Mexican Kitchen</span>
        <h1 className={styles.heroTitle}>
          Tres <span className={styles.heroTitleAccent}>Caminos</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Serving the best Mexican food in the Collinsville &amp; Caseyville, Illinois area.
          Fresh ingredients, authentic recipes, vibrant atmosphere.
        </p>

        <div className={styles.heroRating}>
          <span className={styles.heroStars}>⭐⭐⭐⭐⭐</span>
          <span className={styles.heroRatingText}>
            <span className={styles.heroRatingBold}>4.6</span> from 2,000+ reviews
          </span>
        </div>

        <div className={styles.heroCtas}>
          <Link href="#menu" className={styles.ctaPrimary}>
            🍽️ View Menu
          </Link>
          {/* <Link href="#contact" className={styles.ctaSecondary}>
            🛒 Order Online
          </Link> */}
          <a href="tel:+16189220634" className={styles.ctaCall}>
            📞 Call Restaurant
          </a>
        </div>
      </div>

      {/* <div className={styles.heroScroll}>
        <span className={styles.heroScrollText}>Scroll</span>
        <div className={styles.heroScrollIcon}>
          <div className={styles.heroScrollDot}></div>
        </div>
      </div> */}
    </section>
  );
}
