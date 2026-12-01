const ALLOWED_ORIGINS = [
  'https://cyl-latam.com',
  'https://www.cyl-latam.com',
  'https://cyl-website-3mp.pages.dev',
];

const DEFAULT_RECIPIENT = 'cyl.latams@gmail.com';
const DEFAULT_SENDER = 'CYL Web <onboarding@resend.dev>';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const jsonResponse = (payload, status = 200) => (
  new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
);

const escapeHtml = (value) => (
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
);

const sanitizeField = (value, maxLength) => {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
};

const parseContactPayload = (body) => {
  if (!body || typeof body !== 'object') {
    return { error: 'Solicitud inválida.' };
  }

  const honeypot = sanitizeField(body.website, 100);
  if (honeypot) {
    return { isBot: true };
  }

  const data = {
    name: sanitizeField(body.name, 120),
    company: sanitizeField(body.company, 120),
    email: sanitizeField(body.email, 160),
    phone: sanitizeField(body.phone, 40),
    service: sanitizeField(body.service, 100) || 'Diagnóstico general',
    message: sanitizeField(body.message, 2000),
  };

  if (!data.name || !data.company || !data.email || !data.message) {
    return { error: 'Por favor completa nombre, empresa, correo y detalle del proyecto.' };
  }

  if (!EMAIL_REGEX.test(data.email)) {
    return { error: 'Por favor ingresa un correo electrónico válido.' };
  }

  return { data };
};

const buildEmailContent = (data) => {
  const safeName = escapeHtml(data.name);
  const safeCompany = escapeHtml(data.company);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || 'No indicado');
  const safeService = escapeHtml(data.service);
  const safeMessage = escapeHtml(data.message).replaceAll('\n', '<br />');

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #102a43; max-width: 600px; margin: 0 auto;">
      <div style="background: #001f3f; color: #ffffff; padding: 24px 28px; border-radius: 10px 10px 0 0;">
        <h2 style="margin: 0; font-size: 20px;">Nueva solicitud de consultoría — CYL</h2>
        <p style="margin: 6px 0 0; opacity: 0.85; font-size: 13px;">Recibida desde cyl-latam.com</p>
      </div>
      <div style="border: 1px solid #d9e2ec; border-top: none; padding: 24px 28px; border-radius: 0 0 10px 10px;">
        <p><strong>Nombre:</strong> ${safeName}</p>
        <p><strong>Empresa:</strong> ${safeCompany}</p>
        <p><strong>Correo:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p><strong>Teléfono / WhatsApp:</strong> ${safePhone}</p>
        <p><strong>Área de interés:</strong> ${safeService}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 18px 0;" />
        <p style="margin-bottom: 8px;"><strong>Detalle del reto o proyecto:</strong></p>
        <p style="background: #f8fafc; padding: 14px; border-radius: 8px; line-height: 1.6;">${safeMessage}</p>
      </div>
    </div>
  `;

  const text = [
    'Nueva solicitud de consultoría — CYL (cyl-latam.com)',
    `Nombre: ${data.name}`,
    `Empresa: ${data.company}`,
    `Correo: ${data.email}`,
    `Teléfono / WhatsApp: ${data.phone || 'No indicado'}`,
    `Área de interés: ${data.service}`,
    '',
    'Detalle del proyecto:',
    data.message,
  ].join('\n');

  return {
    subject: `[CYL Web] ${data.service} — ${data.company}`,
    html,
    text,
  };
};

const sendEmailWithResend = async ({ apiKey, from, to, replyTo, content }) => {
  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject: content.subject,
      html: content.html,
      text: content.text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Resend HTTP ${response.status}: ${detail}`);
  }
};

export const onRequestPost = async ({ request, env }) => {
  try {
    const origin = request.headers.get('Origin');
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return jsonResponse({ error: 'Origin not allowed' }, 403);
    }

    const body = await request.json().catch(() => null);
    const parsed = parseContactPayload(body);

    if (parsed.isBot) {
      return jsonResponse({ ok: true, delivered: true });
    }

    if (parsed.error) {
      return jsonResponse({ error: parsed.error }, 400);
    }

    if (!env.RESEND_API_KEY) {
      return jsonResponse({ ok: true, delivered: false, fallback: 'mailto' });
    }

    const content = buildEmailContent(parsed.data);
    await sendEmailWithResend({
      apiKey: env.RESEND_API_KEY,
      from: env.CONTACT_FROM_EMAIL || DEFAULT_SENDER,
      to: env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT,
      replyTo: parsed.data.email,
      content,
    });

    return jsonResponse({ ok: true, delivered: true });
  } catch (error) {
    console.error('Error sending contact email:', error);
    return jsonResponse({ ok: true, delivered: false, fallback: 'mailto' });
  }
};
