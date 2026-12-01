import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={`section-dark ${styles.aboutSection}`} id="about">
      <div className={styles.topGradient}></div>
      <div className={`container ${styles.aboutContainer}`}>
        <div className={`${styles.textContent} reveal-left`}>
          <h2 className={styles.title}>Criterio Técnico y Transparencia</h2>
          <p className={styles.lead}>
            No vendemos tecnología de moda ni sistemas que tu operación no necesita. Combinamos ingeniería de software, integraciones reales y automatización con propósito.
          </p>
          <p className={styles.description}>
            Trabajamos como tu aliado técnico directo: analizamos tus flujos de trabajo y te decimos con honestidad cuándo una integración sencilla resuelve el problema y cuándo sí vale la pena incorporar inteligencia artificial.
          </p>
        </div>
        
        <div className={`${styles.cardContainer} reveal-right`}>
          <div className={styles.philosophyCard}>
            <div className={styles.cardIcon}>
              <span className="material-symbols-outlined">handshake</span>
            </div>
            <h3>Cómo Trabajamos</h3>
            <ul className={styles.list}>
              <li>
                <span className="material-symbols-outlined">check_circle</span>
                <span>Primero ordenamos el proceso, después automatizamos.</span>
              </li>
              <li>
                <span className="material-symbols-outlined">check_circle</span>
                <span>Reglas exactas para tu negocio e IA donde multiplica valor.</span>
              </li>
              <li>
                <span className="material-symbols-outlined">check_circle</span>
                <span>Soluciones en producción, mantenibles y sin costos ocultos.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
