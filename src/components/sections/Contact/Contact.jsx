import React, { useState } from 'react';
import Button from '../../ui/Button/Button';
import styles from './Contact.module.css';

const WHATSAPP_NUMBER = '584246676099';
const OFFICIAL_EMAIL = 'cyl.latams@gmail.com';

const SERVICE_OPTIONS = [
  'Automatización e integraciones (CRM, APIs)',
  'Desarrollo web o aplicación a medida',
  'IA aplicada con criterio (Gemini, validación, chat)',
  'Diagnóstico tecnológico (¿qué necesito realmente?)',
  'Otro requerimiento',
];

const INITIAL_FORM_STATE = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  message: '',
  website: '',
};

const buildMailtoUrl = (data) => {
  const subject = `[Consulta CYL] ${data.service} — ${data.company}`;
  const body = [
    'Hola equipo de Cordero y León, C.A. (CYL),',
    '',
    `Nombre: ${data.name}`,
    `Empresa: ${data.company}`,
    `Correo: ${data.email}`,
    `Teléfono / WhatsApp: ${data.phone || 'No indicado'}`,
    `Área de interés: ${data.service}`,
    '',
    'Detalle del proyecto o reto:',
    data.message,
  ].join('\n');

  return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const buildWhatsAppUrl = (data) => {
  const text = [
    'Hola equipo de CYL, me gustaría conversar sobre un proyecto.',
    '',
    `• Nombre: ${data.name}`,
    `• Empresa: ${data.company}`,
    `• Correo: ${data.email}`,
    `• Área: ${data.service}`,
    `• Detalle: ${data.message}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setSubmittedData(null);
    setErrorMessage('');
    setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmed = {
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      message: formData.message.trim(),
      website: formData.website,
    };

    if (!trimmed.name || !trimmed.company || !trimmed.email || !trimmed.message) {
      setErrorMessage('Por favor completa tu nombre, empresa, correo y una breve descripción.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmed),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrorMessage(result.error || 'No se pudo procesar tu solicitud. Intenta de nuevo.');
        setStatus('idle');
        return;
      }

      setSubmittedData(trimmed);
      setStatus(result.delivered ? 'sent' : 'mailto_ready');
    } catch {
      setSubmittedData(trimmed);
      setStatus('mailto_ready');
    }
  };

  return (
    <section className={`section-dark ${styles.contactSection}`} id="contact">
      <div className={styles.bgImage}>
        <img src="/contact-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.contactContainer}`}>
        <div className={`${styles.formCard} reveal-up`}>
          <span className={`material-symbols-outlined ${styles.icon}`}>mail</span>
          <h2>Conversemos sobre tu Proyecto</h2>
          <p className={styles.subtitle}>
            Cuéntanos qué proceso quieres ordenar, integrar o construir. Te responderemos formalmente a tu correo con un diagnóstico inicial claro y sin compromiso.
          </p>

          {status === 'sent' && submittedData && (
            <div className={styles.feedbackBox} role="status" aria-live="polite">
              <span className={`material-symbols-outlined ${styles.feedbackIcon}`}>check_circle</span>
              <h3>Solicitud enviada correctamente</h3>
              <p>
                Gracias, <strong>{submittedData.name}</strong>. Recibimos tu mensaje en nuestro correo corporativo y te responderemos a <strong>{submittedData.email}</strong> en menos de 24 horas hábiles.
              </p>
              <div className={styles.feedbackActions}>
                <a
                  href={buildWhatsAppUrl(submittedData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryAction}
                >
                  ¿Prefieres agilizar por WhatsApp?
                </a>
                <button type="button" onClick={handleReset} className={styles.linkReset}>
                  Enviar otra consulta
                </button>
              </div>
            </div>
          )}

          {status === 'mailto_ready' && submittedData && (
            <div className={styles.feedbackBox} role="status" aria-live="polite">
              <span className={`material-symbols-outlined ${styles.feedbackIcon}`}>outgoing_mail</span>
              <h3>Tu mensaje formal está listo</h3>
              <p>
                Haz clic abajo para enviarlo directamente desde tu correo a <strong>{OFFICIAL_EMAIL}</strong> con todos los datos completos, o continúa por WhatsApp si lo prefieres.
              </p>
              <div className={styles.feedbackActions}>
                <a href={buildMailtoUrl(submittedData)} className={styles.primaryActionLink}>
                  <span className="material-symbols-outlined">send</span>
                  Enviar correo a {OFFICIAL_EMAIL}
                </a>
                <a
                  href={buildWhatsAppUrl(submittedData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryAction}
                >
                  O enviar por WhatsApp
                </a>
                <button type="button" onClick={handleReset} className={styles.linkReset}>
                  Editar formulario
                </button>
              </div>
            </div>
          )}

          {(status === 'idle' || status === 'submitting') && (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className={styles.honeypot}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-name" className={styles.label}>Nombre completo *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Ej. María González"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-company" className={styles.label}>Empresa / Organización *</label>
                  <input
                    id="contact-company"
                    type="text"
                    name="company"
                    placeholder="Nombre de tu empresa"
                    autoComplete="organization"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-email" className={styles.label}>Correo corporativo *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="nombre@empresa.com"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-phone" className={styles.label}>Teléfono / WhatsApp (opcional)</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="+58 / +1 ..."
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-service" className={styles.label}>Área de interés</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={styles.select}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className={styles.selectOption}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-message" className={styles.label}>Cuéntanos brevemente tu reto o proyecto *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Ej. Queremos conectar nuestro formulario con el CRM o evaluar si realmente necesitamos IA para filtrar documentos..."
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                />
              </div>

              {errorMessage && (
                <p className={styles.errorText} role="alert">{errorMessage}</p>
              )}

              <Button
                variant="primary"
                type="submit"
                disabled={status === 'submitting'}
                className={styles.submitBtn}
              >
                {status === 'submitting' ? 'Enviando solicitud...' : 'Enviar solicitud formal por correo'}
                <span className="material-symbols-outlined">send</span>
              </Button>
            </form>
          )}

          <p className={styles.disclaimer}>
            Correo directo: <a href={`mailto:${OFFICIAL_EMAIL}`} className={styles.inlineLink}>{OFFICIAL_EMAIL}</a> · WhatsApp: <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>+58 424-6676099</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
