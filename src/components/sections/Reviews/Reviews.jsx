import React, { useState, useEffect, useRef } from 'react';
import reviewsData from '../../../data/googleReviews.json';
import styles from './Reviews.module.css';

const GOOGLE_REVIEW_LINK = 'https://g.page/r/CSH6OqFf1tDoEBM/review';

const getCardsPerView = (width) => {
  if (width <= 768) return 1;
  if (width <= 992) return 2;
  return Math.min(3, reviewsData.length || 1);
};

const getAverageRating = (items) => {
  if (!items.length) return '5.0';
  const total = items.reduce((sum, item) => sum + item.rating, 0);
  return (total / items.length).toFixed(1);
};

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(() => getCardsPerView(typeof window !== 'undefined' ? window.innerWidth : 1280));
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const maxIndex = Math.max(0, reviewsData.length - cardsPerView);
  const hasCarouselControls = maxIndex > 0;
  const averageRating = getAverageRating(reviewsData);

  useEffect(() => {
    const handleResize = () => {
      const nextCards = getCardsPerView(window.innerWidth);
      setCardsPerView(nextCards);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, reviewsData.length - nextCards)));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused || !hasCarouselControls) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused, hasCarouselControls, maxIndex]);

  if (!reviewsData.length) {
    return null;
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!hasCarouselControls) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) <= 50) return;

    if (diff > 0) {
      nextSlide();
      return;
    }

    prevSlide();
  };

  return (
    <section className={`section-light ${styles.reviewsSection}`} id="resenas">
      <div className={`container ${styles.container}`}>
        <div className={`${styles.header} reveal-up`}>
          <div className={styles.googleBadge}>
            <span className={styles.googleG}>G</span>
            <div className={styles.stars} aria-label={`${averageRating} de 5 estrellas`}>
              {'★'.repeat(5)}
            </div>
            <span className={styles.ratingText}>
              {averageRating} en Google Reviews · {reviewsData.length} opiniones
            </span>
          </div>
          <h2>Lo que dicen nuestros clientes</h2>
          <p>Opiniones reales verificadas en Google de quienes han confiado sus proyectos a Cordero y León, C.A.</p>
        </div>

        <div
          className={styles.sliderWrapper}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {hasCarouselControls && (
            <button
              type="button"
              className={`${styles.navBtn} ${styles.prevBtn}`}
              onClick={prevSlide}
              aria-label="Anterior testimonio"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
          )}

          <div className={styles.sliderViewport}>
            <div
              className={styles.sliderTrack}
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
              }}
            >
              {reviewsData.map((review) => (
                <div key={review.id} className={styles.slideItem}>
                  <article className={styles.card}>
                    <div className={styles.cardHeader}>
                      <div
                        className={styles.avatarInitials}
                        style={{ backgroundColor: review.badgeColor }}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div>
                        <h3 className={styles.name}>{review.author}</h3>
                        <p className={styles.role}>{review.source} · {review.date}</p>
                      </div>
                    </div>
                    <div className={styles.starsRow} aria-label={`${review.rating} de 5 estrellas`}>
                      {'★'.repeat(review.rating)}
                    </div>
                    <p className={styles.comment}>&ldquo;{review.comment}&rdquo;</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {hasCarouselControls && (
            <button
              type="button"
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={nextSlide}
              aria-label="Siguiente testimonio"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          )}
        </div>

        {hasCarouselControls && (
          <div className={styles.dotsContainer}>
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir a testimonio ${index + 1}`}
              />
            ))}
          </div>
        )}

        <div className={`${styles.ctaWrapper} reveal-up`}>
          <a
            href={GOOGLE_REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.googleCtaBtn}
          >
            <span className={styles.googleIcon}>G</span>
            ¿Eres nuestro cliente? Déjanos tu reseña en Google
            <span className="material-symbols-outlined">open_in_new</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
