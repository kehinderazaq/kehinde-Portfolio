# Kehinde Razaq — Portfolio

Personal portfolio of Kehinde Razaq, a full-stack software developer working with C#, .NET, PostgreSQL, React and n8n. Live at [kehinderazaq.com](https://www.kehinderazaq.com).

Built with Next.js (App Router), React 19, TypeScript and Framer Motion, and deployed on Vercel.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Runs the production build |
| `npm run lint` | Type check |
| `npm test` | Playwright tests in Chromium, Firefox and WebKit |
| `npm run test:visual:update` | Saves new screenshots for the visual tests |
| `npm run test:smoke` | Quick checks against the live site |
| `npm run perf` | Lighthouse scores for the production build |

## Project structure

```
src/
  app/          Routes, SEO metadata and API routes
  views/        Page UI
  components/   Shared layout and UI pieces
  store/        Site content: portfolioData.ts and notes.ts
  lib/          Site settings and n8n helpers
tests/          Playwright tests
public/         Images and the CV
```

To update the content, edit `src/store/portfolioData.ts` and `src/store/notes.ts`. To update the CV, replace `public/Kehinde-Razaq-CV.pdf`.

## Environment variables

Copy `.env.example` to `.env.local`, and add the same values in Vercel.

| Variable | Purpose |
| --- | --- |
| `N8N_CONTACT_WEBHOOK_URL` | n8n webhook that receives the contact form |
| `N8N_CHAT_WEBHOOK_URL` | n8n webhook for the chat assistant. In production, the chat button only appears when this is set |
| `N8N_WEBHOOK_SECRET` | Sent to n8n in the `x-webhook-secret` header |
| `NEXT_PUBLIC_SITE_URL` | Optional. Domain used for share links and the sitemap |

## n8n

The contact form and chat post to n8n through `/api/contact` and `/api/chat`. Both routes check the request's origin, limit how often one visitor can send, and time out if n8n is slow.

On each Webhook node, set the method to POST and use Header Auth, named `x-webhook-secret`, with the value of `N8N_WEBHOOK_SECRET`.

| Webhook | Receives (in `$json.body`) | Must return |
| --- | --- | --- |
| Contact | `name`, `email`, `project`, `message`, `submittedAt` | Any 2xx response |
| Chat | `chatInput`, `sessionId` (use it as the memory key) | `{ "output": "..." }` within 50 seconds |

Without the contact URL, the form offers an email draft instead. Without the chat URL, the chat button is hidden in production, and `npm run dev` shows it with a preview reply.

## Tests

The tests start the production build themselves, so run `npm run build` first. Contact and chat requests are mocked, so tests never send real messages.

The visual tests compare pages with saved screenshots and run on macOS only. After an intended design change, run `npm run test:visual:update`.
