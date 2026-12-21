'use client';

import { PageWrapper } from '../components/PageWrapper';

const groups = [
  { title: 'Backend and APIs', copy: 'The part your customers never see but always feel. Secure services that keep working as you grow.', items: ['C#', '.NET Core', 'ASP.NET Core', 'RESTful API design', 'Microservices', 'Stripe payments'] },
  { title: 'Databases', copy: 'Your data kept organised, consistent and quick to reach, so pages do not slow down as records pile up.', items: ['PostgreSQL', 'Supabase', 'Relational schema design', 'Query optimisation'] },
  { title: 'Websites and apps', copy: 'Clear, fast interfaces that people understand the first time, on a phone or a desktop.', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Chakra UI', 'React Native', 'Responsive, mobile-first layouts'] },
  { title: 'AI and automation', copy: 'Hours of copying, chasing and replying handed to workflows and AI agents, so your team can do the work that needs people.', items: ['n8n workflows', 'Webhooks', 'HTTP / REST nodes', 'Cron triggers', 'Error handling', 'Autonomous AI agents', 'Tool calling', 'RAG', 'Agent memory', 'LLM API integration', 'Cross-platform data sync / ETL', 'Prompt engineering', 'AI-assisted code refactoring'] },
  { title: 'Testing and quality', copy: 'Problems found before your customers find them. I check the full journey, across browsers, for speed, access and search.', items: ['End-to-end testing (Playwright)', 'Visual regression', 'Cross-browser (Chromium, Firefox, WebKit)', 'Accessibility (axe-core, WAVE, keyboard-only)', 'Performance (Lighthouse, Sitespeed.io)', 'SEO and link audits (Screaming Frog)', 'Production smoke tests'] },
  { title: 'Delivery and teamwork', copy: 'Small, reviewed releases and regular updates, so you always know where the work stands.', items: ['Git', 'GitHub', 'CI/CD', 'Agile / Scrum', 'Sprint planning', 'Peer code reviews', 'Microsoft Azure (MSc projects)'] },
];

const process = [
  ['Shape', 'We agree the problem, what success looks like and a clear plan.'],
  ['Build', 'You see progress in small working pieces, not one big reveal at the end.'],
  ['Check', 'I test the real journeys, the edge cases, accessibility and every screen size.'],
  ['Ship', 'It goes live, we see how people use it, and we improve from there.'],
];

export const SkillsPage = () => (
  <PageWrapper
    eyebrow="Toolkit"
    title="Skills that get products finished."
    subtitle="Add me to your team, give me the whole build, or just the part you are missing. Here is what I use, and what it does for you."
  >
    <div className="list">
      {groups.map((group) => (
        <article key={group.title}>
          <div><h3>{group.title}</h3><p style={{ marginTop: 10 }}>{group.copy}</p></div>
          <div className="tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
        </article>
      ))}
    </div>

    <h2 className="display block-title">How the work moves</h2>
    <div className="list">
      {process.map(([title, copy]) => (
        <article key={title}><h3>{title}</h3><p>{copy}</p></article>
      ))}
    </div>
  </PageWrapper>
);
