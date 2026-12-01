import React from 'react';
import ParticlesBackground from '../../ui/ParticlesBackground/ParticlesBackground';
import styles from './Benefits.module.css';

const Benefits = () => {
  return (
    <section className={`section-light ${styles.benefitsSection}`} id="benefits">
      <ParticlesBackground />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className={`${styles.header} reveal-up`}>
          <h2>Soluciones Reales. Impacto Medible.</h2>
          <p>
            Cada proyecto que construimos busca ahorrar horas de trabajo manual, evitar errores operativos y darte control real sobre tus canales digitales.
          </p>
        </div>
        
        <div className={styles.grid}>
          <div className={`${styles.item} reveal-up`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">monitoring</span>
            </div>
            <h4>Inversión Inteligente</h4>
            <p>Combinamos lógica tradicional con IA solo en la capa necesaria para mantener tus costos operativos bajo control.</p>
          </div>
          
          <div className={`${styles.item} reveal-up`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <h4>Menos Trabajo Manual</h4>
            <p>Automatizamos sincronizaciones, filtros de archivos y captura de leads para que tu equipo se enfoque en vender y atender.</p>
          </div>
          
          <div className={`${styles.item} reveal-up`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">lan</span>
            </div>
            <h4>Operación Conectada</h4>
            <p>Tu sitio web, formularios, CRM y reseñas de clientes funcionando en sincronía sin depender de hojas sueltas.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
