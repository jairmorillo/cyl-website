import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const INSTAGRAM_URL = 'https://www.instagram.com/cyl.latam/';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61586724488161';
const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=opiniones+de+cordero+y+leon%2C+c.a+&hl=es-VE';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <Link to="/">
          <img src="/white-logo.png" alt="CYL Consultoría Logo" className={styles.logoImg} />
        </Link>
      </div>
      
      <div className={styles.links}>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/privacidad">Privacidad</Link>
        <Link to="/terminos">Términos</Link>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
          Google Reviews <span className="material-symbols-outlined">open_in_new</span>
        </a>
      </div>

      <div className={styles.socialGroup}>
        <div className={styles.socialIcons}>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="Instagram de CYL"
            title="Instagram @cyl.latam"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
            </svg>
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="Facebook de CYL"
            title="Facebook CYL"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.26 0-3.81 1.38-3.81 3.92v2.18H7.88v2.96h2.56V21h3.06z" />
            </svg>
          </a>
        </div>
        <div className={styles.copyright}>
          © 2026 Cordero y León, C.A. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
