import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <Image
                src="/logo.svg"
                alt="Tres Caminos Mexican Restaurant"
                width={160}
                height={57}
              />
            </div>
            <p className={styles.footerBrandText}>
              Serving authentic Mexican cuisine with love in Caseyville, Illinois since
              day one. Fresh ingredients, family recipes, unforgettable flavors.
            </p>
            <div className={styles.footerSocial}>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerSocialLink}
                aria-label="Facebook"
              >
                📘
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerSocialLink}
                aria-label="Instagram"
              >
                📸
              </a>
              <a
                href="https://www.yelp.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerSocialLink}
                aria-label="Yelp"
              >
                ⭐
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.footerColTitle}>Quick Links</h3>
            <ul className={styles.footerLinks}>
              <li>
                <Link href="#home" className={styles.footerLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className={styles.footerLink}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#menu" className={styles.footerLink}>
                  Menu
                </Link>
              </li>
              <li>
                <Link href="#gallery" className={styles.footerLink}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#reviews" className={styles.footerLink}>
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.footerColTitle}>Visit Us</h3>
            <ul className={styles.footerLinks}>
              <li>
                <span className={styles.footerLink}>📍 601 N Main St</span>
              </li>
              <li>
                <span className={styles.footerLink}>Caseyville, IL 62232</span>
              </li>
              <li>
                <a href="tel:+16189220634" className={styles.footerLink}>
                  📞 (618) 922-0634
                </a>
              </li>
              <li>
                <Link href="#location" className={styles.footerLink}>
                  📍 Get Directions
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerNewsletter}>
            <h3 className={styles.footerColTitle}>Stay Updated</h3>
            <p className={styles.footerNewsletterText}>
              Get updates on our specials, events, and new menu items.
            </p>
            <div className={styles.footerNewsletterForm}>
              <input
                type="email"
                placeholder="Your email"
                className={styles.footerNewsletterInput}
                aria-label="Email for newsletter"
              />
              <button className={styles.footerNewsletterBtn}>Subscribe</button>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} Tres Caminos Mexican Restaurant. All rights
            reserved.
          </p>
          <div className={styles.footerBottomLinks}>
            <a href="#" className={styles.footerBottomLink}>
              Privacy Policy
            </a>
            <a href="#" className={styles.footerBottomLink}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
