import Image from 'next/image';
import styles from './Menu.module.css';

const menuItems = [
  {
    name: 'Burritos',
    description:
      'Oversized flour tortillas stuffed with your choice of seasoned meat, rice, beans, cheese, and fresh toppings.',
    price: 'From $12.99',
    image: 'https://tres-caminos.com/picts/tres-caminos-03.jpg',
    tag: '🔥 Most Popular',
  },
  {
    name: 'Tacos',
    description:
      'Authentic street-style tacos with tender shredded beef, fresh onions, cilantro, and homemade salsa.',
    price: 'From $3.50',
    image: 'https://tres-caminos.com/picts/tres-caminos-04.jpg',
    tag: '⭐ Customer Favorite',
  },
  {
    name: 'Chimichangas',
    description:
      'Deep-fried flour tortillas filled with seasoned chicken or beef, topped with cheese sauce and sour cream.',
    price: 'From $13.99',
    image: 'https://tres-caminos.com/picts/tres-caminos-05.jpg',
    tag: '🌶️ Crispy & Delicious',
  },
  {
    name: 'Fajitas',
    description:
      'Sizzling platters of grilled chicken, steak, or shrimp with peppers, onions, rice, and warm tortillas.',
    price: 'From $15.99',
    image: 'https://tres-caminos.com/picts/tres-caminos-06.jpg',
    tag: '🔥 Sizzling Hot',
  },
  {
    name: 'Nachos Locos',
    description:
      'Flour tortilla chips topped with refried beans, pico de gallo, sour cream, grilled chicken, and cheese dip.',
    price: '$15.99',
    image: 'https://tres-caminos.com/picts/tres-caminos-09.jpg',
    tag: '🏆 House Special',
  },
  {
    name: 'Drinks & Margaritas',
    description:
      'Handcrafted margaritas in Peach, Strawberry, Mango, or Lime. Also serving Mexican beers and soft drinks.',
    price: 'From $5.99',
    image: 'https://tres-caminos.com/picts/tres-caminos-01.jpg',
    tag: '🍹 Refreshing',
  },
];

export default function Menu() {
  return (
    <section id="menu" className={styles.menu}>
      <div className={styles.menuContainer}>
        <div className={styles.menuHeader}>
          <span className={styles.menuLabel}>Explore Our Flavors</span>
          <h2 className={styles.menuTitle}>Our Menu</h2>
          <p className={styles.menuSubtitle}>
            From sizzling fajitas to handcrafted margaritas — discover the authentic
            taste of Mexico.
          </p>
        </div>

        <div className={styles.menuGrid}>
          {menuItems.map((item) => (
            <div key={item.name} className={styles.menuCard}>
              <div className={styles.menuCardImage}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
                <div className={styles.menuCardOverlay} />
                <span className={styles.menuCardPrice}>{item.price}</span>
              </div>
              <div className={styles.menuCardBody}>
                <h3 className={styles.menuCardName}>{item.name}</h3>
                <p className={styles.menuCardDesc}>{item.description}</p>
                <span className={styles.menuCardTag}>{item.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
