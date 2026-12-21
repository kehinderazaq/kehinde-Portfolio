import { callN8n, fail, readRequest, text } from '../../../lib/n8n';

export const maxDuration = 20;

export async function POST(request: Request) {
  const body = await readRequest(request, { name: 'contact', limit: 5, windowMs: 10 * 60_000, maxBytes: 20_000 });
  if (body instanceof Response) return body;

  // Honeypot: people never see this field, so anything in it came from a bot.
  if (text(body.website)) return Response.json({ ok: true });

  const name = text(body.name);
  const email = text(body.email);
  const project = text(body.project) || 'Not specified';
  const message = text(body.message);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail('Please add your name, a valid email and a message.', 400);
  }
  if (name.length > 120 || email.length > 254 || project.length > 120 || message.length > 5000) {
    return fail('One of the fields is too long.', 400);
  }

  const url = process.env.N8N_CONTACT_WEBHOOK_URL;
  if (!url) return fail('The form is not available right now.', 503);

  try {
    await callN8n(url, { name, email, project, message, submittedAt: new Date().toISOString() }, 15_000);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Contact webhook failed:', error);
    return fail('Your message could not be sent.', 502);
  }
}
