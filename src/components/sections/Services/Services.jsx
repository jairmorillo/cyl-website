import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticlesBackground from '../../ui/ParticlesBackground/ParticlesBackground';
import styles from './Services.module.css';

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className={`section-light ${styles.servicesSection}`} id="services" ref={sectionRef}>
      <ParticlesBackground />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className={styles.header}>
          <span className={styles.tag}>Ecosistema de Soluciones</span>
          <h2 className={styles.title}>Servicios Especializados</h2>
        </div>
        
        <div className={styles.grid}>
          {/* Large Card 1 */}
          <div className={`${styles.card} ${styles.cardLarge} service-card`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">memory</span>
            </div>
            <h3>Automatización e Integraciones</h3>
            <p>
              Conectamos tu sitio web, CRM (GoHighLevel, Zoho), plataformas operativas como CompanyCam, correos y APIs para eliminar carga manual repetitiva y evitar fugas de información.
            </p>
            <a href="#contact" className={styles.link}>
              Evaluar un proceso <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>

          {/* Small Card 1 */}
          <div className={`${styles.card} service-card`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">devices</span>
            </div>
            <h3>Desarrollo Web y Aplicaciones</h3>
            <p>
              Construimos sitios corporativos, portales de conversión y aplicaciones web a medida rápidas, seguras y pensadas para operar en condiciones reales.
            </p>
          </div>

          {/* Small Card 2 */}
          <div className={`${styles.card} service-card`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <h3>IA Aplicada con Criterio</h3>
            <p>
              Validación automática de imágenes y documentos con Gemini, asistentes conversacionales y generación visual integrada sin desperdiciar presupuesto en llamadas innecesarias.
            </p>
          </div>

          {/* Small Card 3 */}
          <div className={`${styles.card} service-card`}>
            <div className={styles.iconWrapper}>
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <h3>Presencia Digital y Captación</h3>
            <p>
              Optimización SEO técnico, integración de Google Reviews, analítica y formularios formales para convertir visitas en oportunidades comerciales reales.
            </p>
          </div>

          {/* Small Card 4 */}
          <div className={`${styles.card} ${styles.cardDark} service-card`}>
            <div className={styles.iconWrapperDark}>
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <h3>Consultoría y Diagnóstico IT</h3>
            <p>Te ayudamos a decidir qué construir, qué integrar y dónde NO necesitas gastar.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
