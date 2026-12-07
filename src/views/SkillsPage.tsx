'use client';

import { PageWrapper } from '../components/PageWrapper';

const groups = [
  { title: 'Frontend engineering', copy: 'Responsive, mobile-first interfaces with clear component boundaries and sensible states.', items: ['TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'Chakra UI', 'Mobile-first layouts', 'Responsive architecture'] },
  { title: 'Backend architecture', copy: 'Secure services and endpoints built around readable contracts and maintainable logic.', items: ['C#', '.NET Core', 'ASP.NET Core', 'RESTful API design', 'Microservices', 'Server-side logic'] },
  { title: 'Database management', copy: 'Relational data modelled properly and queried quickly, even as it grows.', items: ['PostgreSQL', 'Relational schema design', 'Query optimisation'] },
  { title: 'AI-assisted engineering', copy: 'AI used to shorten delivery cycles and improve code, with human judgement on every change.', items: ['AI-driven workflows', 'Prompt engineering', 'AI-assisted code refactoring'] },
  { title: 'DevOps and tools', copy: 'Release practices that carry a product from a local build to a dependable launch.', items: ['Git', 'GitHub', 'Azure', 'CI/CD pipelines', 'Playwright', 'n8n automation', 'Version control'] },
  { title: 'Methods and integration', copy: 'Working in agile teams and connecting every layer so the product behaves as one.', items: ['Full-stack integration', 'Writing test cases', 'AI-assisted testing', 'Agile / Scrum', 'Sprint planning', 'Peer code reviews'] },
];

const process = [
  ['Shape', 'Break the brief into a clear product and technical plan.'],
  ['Build', 'Work in focused, reviewable slices with readable decisions.'],
  ['Check', 'Test behaviour, edge cases, accessibility and responsiveness.'],
  ['Ship', 'Release, observe, learn, and improve the next decision.'],
];

export const SkillsPage = () => (
  <PageWrapper
    eyebrow="Toolkit"
    title="The stack serves the outcome."
    subtitle="Tools matter, but choosing and connecting them well matters more."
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
