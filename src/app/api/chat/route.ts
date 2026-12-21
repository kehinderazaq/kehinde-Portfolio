import { callN8n, fail, readRequest, text } from '../../../lib/n8n';

export const maxDuration = 60;

/** Accepts { output }, { reply }, { text }, the same inside an array, or plain text. */
const readReply = (raw: string) => {
  try {
    const parsed: unknown = JSON.parse(raw);
    const item = Array.isArray(parsed) ? parsed[0] : parsed;
    if (typeof item === 'string') return item.trim();
    return text(item?.output) || text(item?.reply) || text(item?.text);
  } catch {
    return raw.trim();
  }
};

export async function POST(request: Request) {
  const body = await readRequest(request, { name: 'chat', limit: 20, windowMs: 10 * 60_000, maxBytes: 6_000 });
  if (body instanceof Response) return body;

  const chatInput = text(body.message);
  const sessionId = text(body.sessionId);
  if (!chatInput || !/^[\w-]{8,64}$/.test(sessionId)) return fail('Invalid message.', 400);
  if (chatInput.length > 1000) return fail('Please keep messages under 1,000 characters.', 400);

  const url = process.env.N8N_CHAT_WEBHOOK_URL;
  if (!url && process.env.NODE_ENV === 'development') {
    return Response.json({ reply: 'This is a preview reply. Real answers start once the n8n chat webhook is connected.' });
  }
  if (!url) return fail('Chat is not available right now.', 503);

  try {
    const reply = readReply(await callN8n(url, { sessionId, chatInput }, 50_000));
    if (!reply) throw new Error('n8n returned no reply text');
    return Response.json({ reply });
  } catch (error) {
    console.error('Chat webhook failed:', error);
    return fail('I could not get a reply. Please try again.', 502);
  }
}
