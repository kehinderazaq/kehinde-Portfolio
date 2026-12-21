# Kehinde Razaq — Portfolio

Next.js (App Router) + React 19 + TypeScript + framer-motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # run the production build
```

- Content lives in `src/store/portfolioData.ts` and `src/store/notes.ts`.
- Pages are in `src/app` (routes + SEO metadata) and `src/views` (page UI).
- Photo: add it to `public/` and set `photo` in `portfolioData.ts`.
- Résumé: replace `public/Kehinde-Razaq-CV.pdf`.
- Set `NEXT_PUBLIC_SITE_URL` to your real domain for correct share links and sitemap.

## n8n

The contact form and AI chat post to n8n through `/api/contact` and `/api/chat`. Copy `.env.example` to `.env.local` to configure them.

On both Webhook nodes: method POST, Header Auth with name `x-webhook-secret` and the value of `N8N_WEBHOOK_SECRET`.

| Webhook | Receives (in `$json.body`) | Must return |
| --- | --- | --- |
| Contact | `name`, `email`, `project`, `message`, `submittedAt` | Any 2xx response |
| Chat | `chatInput`, `sessionId` (use as the memory key) | `{ "output": "..." }` within 50 seconds |

Without the contact URL, the form offers an email draft instead. Without the chat URL, the chat button is hidden in production; `npm run dev` shows it with a preview reply.
