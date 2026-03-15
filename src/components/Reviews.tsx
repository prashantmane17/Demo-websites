import styles from './Reviews.module.css';

const reviews = [
  {
    stars: '⭐⭐⭐⭐⭐',
    text: 'The best tacos I\'ve ever had, and I\'ve had a lot of tacos! Best flavored shredded beef, onions, cilantro and served with a dipping sauce. Absolutely incredible!',
    name: 'Sarah M.',
    initial: 'S',
    source: 'Google Review',
  },
  {
    stars: '⭐⭐⭐⭐⭐',
    text: 'Good solid Mexican food menu and good margaritas. It has a great ambiance and every time I have been there service is great! The prices are competitive.',
    name: 'Michael R.',
    initial: 'M',
    source: 'Google Review',
  },
  {
    stars: '⭐⭐⭐⭐⭐',
    text: 'I enjoy a visit to Tres Caminos! They have great lunch specials! The portions are generous, the food is always fresh, and the staff is incredibly friendly.',
    name: 'Jennifer L.',
    initial: 'J',
    source: 'Google Review',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className={styles.reviews}>
      <div className={styles.reviewsContainer}>
        <div className={styles.reviewsHeader}>
          <span className={styles.reviewsLabel}>What People Say</span>
          <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
          <p className={styles.reviewsSubtitle}>
            Don&apos;t just take our word for it — hear what our customers love about us.
          </p>
          <div className={styles.reviewsBadge}>
            <span className={styles.reviewsBadgeStars}>⭐⭐⭐⭐⭐</span>
            <span className={styles.reviewsBadgeRating}>4.6</span>
            <span className={styles.reviewsBadgeText}>from 2,060+ Google reviews</span>
          </div>
        </div>

        <div className={styles.reviewsGrid}>
          {reviews.map((review) => (
            <div key={review.name} className={styles.reviewCard}>
              <span className={styles.reviewCardQuote}>&ldquo;</span>
              <span className={styles.reviewCardStars}>{review.stars}</span>
              <p className={styles.reviewCardText}>&ldquo;{review.text}&rdquo;</p>
              <div className={styles.reviewCardAuthor}>
                <div className={styles.reviewCardAvatar}>{review.initial}</div>
                <div>
                  <div className={styles.reviewCardName}>{review.name}</div>
                  <div className={styles.reviewCardSource}>{review.source}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.reviewsGoogle}>
          <a
            href="https://maps.app.goo.gl/G4GPfkhSEf9cSdFJA"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.reviewsGoogleLink}
          >
            📍 See All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
