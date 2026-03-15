'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';

import styles from './Gallery.module.css';

const galleryImages = [
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-03.jpg',
    alt: 'Delicious burrito platter',
    label: 'Burritos',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-04.jpg',
    alt: 'Street-style tacos',
    label: 'Tacos',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-05.jpg',
    alt: 'Crispy chimichangas',
    label: 'Chimichangas',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-06.jpg',
    alt: 'Sizzling fajitas',
    label: 'Fajitas',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-09.jpg',
    alt: 'Nachos Locos special',
    label: 'Nachos Locos',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-10.jpg',
    alt: 'Fresh Mexican dish',
    label: 'Specials',
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-11.jpg',
    alt: 'Chef special platter',
    label: "Chef's Choice",
  },
  {
    src: 'https://tres-caminos.com/picts/tres-caminos-12.jpg',
    alt: 'Mexican dessert',
    label: 'Desserts',
  },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen]);

  // Sync swiper to active index when lightbox opens
  useEffect(() => {
    if (lightboxOpen && swiperRef.current) {
      swiperRef.current.slideTo(activeIndex, 0);
    }
  }, [lightboxOpen, activeIndex]);

  return (
    <section id="gallery" className={styles.gallery}>
      <div className={styles.galleryContainer}>
        <div className={styles.galleryHeader}>
          <span className={styles.galleryLabel}>Visual Feast</span>
          <h2 className={styles.galleryTitle}>Food Gallery</h2>
          <p className={styles.gallerySubtitle}>
            A taste of what awaits you — every dish crafted with passion and tradition.
          </p>
        </div>

        <div className={styles.galleryGrid}>
          {galleryImages.map((img, index) => (
            <div
              key={img.src}
              className={styles.galleryItem}
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ objectFit: 'cover' }}
              />
              <span className={styles.galleryItemLabel}>{img.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className={styles.lightboxOverlay} onClick={closeLightbox}>
          <div className={styles.lightbox} onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button
              className={styles.lightboxClose}
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              ✕
            </button>

            {/* Main image area with Swiper */}
            <div className={styles.lightboxMain}>
              <Swiper
                modules={[Navigation]}
                navigation={{
                  nextEl: `.${styles.lightboxNext}`,
                  prevEl: `.${styles.lightboxPrev}`,
                }}
                initialSlide={activeIndex}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                spaceBetween={0}
                slidesPerView={1}
                className={styles.lightboxSwiper}
              >
                {galleryImages.map((img) => (
                  <SwiperSlide key={img.src} className={styles.lightboxSlide}>
                    <div className={styles.lightboxImageWrapper}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="70vw"
                        style={{ objectFit: 'contain' }}
                        priority
                      />
                    </div>
                    <div className={styles.lightboxLabel}>{img.label}</div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Custom navigation arrows */}
              <button className={styles.lightboxPrev} aria-label="Previous image">
                ‹
              </button>
              <button className={styles.lightboxNext} aria-label="Next image">
                ›
              </button>
            </div>

            {/* Thumbnails on the right */}
            <div className={styles.lightboxThumbnails}>
              <div className={styles.lightboxThumbTitle}>Gallery</div>
              <div className={styles.lightboxThumbList}>
                {galleryImages.map((img, index) => (
                  <button
                    key={img.src}
                    className={`${styles.lightboxThumb} ${
                      index === activeIndex ? styles.lightboxThumbActive : ''
                    }`}
                    onClick={() => {
                      setActiveIndex(index);
                      swiperRef.current?.slideTo(index);
                    }}
                    aria-label={`View ${img.label}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="100px"
                      style={{ objectFit: 'cover' }}
                    />
                    <span className={styles.lightboxThumbLabel}>{img.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
