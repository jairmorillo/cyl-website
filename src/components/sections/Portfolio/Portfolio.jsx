import React from 'react';
import ParticlesBackground from '../../ui/ParticlesBackground/ParticlesBackground';
import styles from './Portfolio.module.css';

const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=opiniones+de+cordero+y+leon%2C+c.a+&hl=es-VE';

const projects = [
  {
    title: 'Florida Quality Roof Solution',
    category: 'Construcción & Integraciones / Florida, USA',
    metric: 'CompanyCam + Gemini + HighLevel',
    description: 'Rediseño completo con galería sincronizada a ~1,500 proyectos de CompanyCam mediante doble filtro (heurística en PHP + validación con Google Gemini para evitar publicar facturas o documentos privados) e integración de leads con GoHighLevel CRM.',
    image: '/projects/fqroofs.com.png',
    url: 'https://fqroofs.com/'
  },
  {
    title: 'My Steps App (Inleonca)',
    category: 'MedTech & IA Generativa',
    metric: 'Cálculo Clínico + IA Foto/Video',
    description: 'Aplicación médica que calcula y preselecciona componentes protésicos según tipo de amputación, peso, altura y movilidad, integrando IA generativa para que el paciente se vea en imagen y video caminando con su prótesis.',
    image: '/projects/my-steps-app.png',
    url: 'https://app.mysteps-app.com/'
  },
  {
    title: 'My Steps Landing (Inleonca)',
    category: 'MedTech / Ecosistema Digital',
    metric: 'Portal de Producto',
    description: 'Landing page diseñada para presentar el ecosistema My Steps de Inleonca, explicando el flujo de preselección y simulación protésica para clínicas, especialistas y pacientes.',
    image: '/projects/my-steps-landing.png',
    url: 'https://mysteps-app.com/'
  },
  {
    title: 'Iglesia Comunidad de Fe Nuevo Amanecer',
    category: 'Portal Institucional / Ingeniería Real',
    metric: 'Audio MP3 Antiapagones',
    description: 'Plataforma institucional que detecta fecha y hora del navegador para mostrar el servicio más cercano e incluye un grabador de audio MP3 progresivo en Chrome que resguarda la grabación incluso ante cortes eléctricos.',
    image: '/projects/icfna.com.png',
    url: 'https://icfna.com/'
  },
  {
    title: 'RZ Agentes Aduanales & Tributarios',
    category: 'Comercio Exterior & Legal B2B',
    metric: 'Google Reviews + Web B2B',
    description: 'Portal corporativo para consultoría aduanera y tributaria con sincronización automática de reseñas reales de Google y formulario de contacto formal conectado al correo institucional.',
    image: '/projects/Rz-logistica-y-aduanera.png',
    url: 'https://rzaduaneraytributaria.com/'
  },
  {
    title: 'DNA Roofing LLC',
    category: 'Servicios Industriales / Florida, USA',
    metric: 'Producción Estable',
    description: 'Sitio web corporativo en operación continua durante años para presentación de servicios de techado comercial, portafolio de obras y recepción directa de solicitudes de inspección.',
    image: '/projects/dna-roofing.png',
    url: 'https://dnaroofingfl.com/'
  }
];

const Portfolio = () => {
  return (
    <section className={`section-light ${styles.portfolioSection}`} id="portafolio">
      <ParticlesBackground />
      
      <div className={`container ${styles.container}`}>
        <div className={`${styles.header} reveal-up`}>
          <span className={styles.tag}>Casos Reales en Producción</span>
          <h2>Proyectos Destacados</h2>
          <p>Desde integraciones con CRM y filtros híbridos de IA hasta aplicaciones médicas y soluciones prácticas para operación real.</p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={`${styles.card} reveal-up`}>
              <div className={styles.imageContainer}>
                <img src={project.image} alt={project.title} className={styles.image} loading="lazy" />
                <span className={styles.badge}>{project.metric}</span>
              </div>
              
              <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
                  Visitar Sitio
                  <span className="material-symbols-outlined">open_in_new</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.reviewsBar} reveal-up`}>
          <p>¿Ya trabajaste con Cordero y León, C.A.? Consulta nuestras opiniones o deja tu reseña verificada en Google.</p>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className={styles.reviewsLink}>
            <span className="material-symbols-outlined">reviews</span>
            Ver o dejar reseña en Google
            <span className="material-symbols-outlined">open_in_new</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
