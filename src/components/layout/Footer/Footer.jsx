import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const INSTAGRAM_URL = 'https://www.instagram.com/cyl.latam/';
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
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
          Instagram <span className="material-symbols-outlined">open_in_new</span>
        </a>
        <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={styles.externalLink}>
          Google Reviews <span className="material-symbols-outlined">open_in_new</span>
        </a>
      </div>
      
      <div className={styles.copyright}>
        © 2026 Cordero y León, C.A. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
