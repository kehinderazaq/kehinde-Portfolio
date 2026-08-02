import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  IconArrowRight,
  IconBrandReact,
  IconBrandTypescript,
  IconCloud,
  IconCode,
  IconDatabase,
  IconGitBranch,
  IconServer,
  IconTestPipe,
} from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';

const groups = [
  {
    icon: IconBrandReact,
    number: '01',
    title: 'Frontend systems',
    copy: 'Responsive, mobile-first interfaces with clear component boundaries, useful motion, and thoughtful states.',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Chakra UI', 'Mobile-first UI', 'Responsive Architecture'],
  },
  {
    icon: IconServer,
    number: '02',
    title: 'Backend & APIs',
    copy: 'Secure services and endpoints structured around readable contracts and maintainable business logic.',
    items: ['C#', '.NET Core', 'RESTful APIs', 'Microservices', 'Server-side Logic', 'Authentication'],
  },
  {
    icon: IconDatabase,
    number: '03',
    title: 'Data, AI & delivery',
    copy: 'Data, cloud and AI-assisted practices that move a product from a local build to a dependable release.',
    items: ['PostgreSQL', 'Schema Design', 'Query Optimisation', 'AWS', 'GitHub', 'CI/CD', 'AI-assisted Refactoring'],
  },
];

const workflow = [
  { icon: IconCode, title: 'Shape', copy: 'Break the brief into a clear product and technical plan.' },
  { icon: IconGitBranch, title: 'Build', copy: 'Work in focused, reviewable slices with readable decisions.' },
  { icon: IconTestPipe, title: 'Check', copy: 'Validate behavior, edge cases, accessibility, and responsiveness.' },
  { icon: IconCloud, title: 'Ship', copy: 'Release, observe, learn, and improve the next decision.' },
];

export const SkillsPage = () => (
  <PageWrapper
    eyebrow="Tools & approach"
    title="The stack serves the outcome."
    subtitle="Technologies matter, but the ability to choose, connect, and apply them with good judgment matters more."
    number="03"
  >
    <section className="toolkit-grid">
      {groups.map(({ icon: Icon, ...group }, index) => (
        <motion.article
          key={group.number}
          className="toolkit-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
        >
          <div className="toolkit-card__icon"><Icon size={28} /></div>
          <span>{group.number}</span>
          <h2>{group.title}</h2>
          <p>{group.copy}</p>
          <div className="toolkit-card__items">
            {group.items.map((item) => <small key={item}>{item}</small>)}
          </div>
        </motion.article>
      ))}
    </section>

    <section className="workflow-section">
      <div className="section-heading section-heading--split">
        <div><p className="eyebrow">Beyond the stack</p><h2>How the work<br /><em>moves forward.</em></h2></div>
        <p className="section-heading__aside">A lightweight process that keeps product intent visible while the technical details take shape.</p>
      </div>
      <div className="workflow-grid">
        {workflow.map(({ icon: Icon, ...step }, index) => (
          <article key={step.title}>
            <div><span>0{index + 1}</span><Icon size={21} /></div>
            <h3>{step.title}</h3><p>{step.copy}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="learning-note">
      <IconBrandTypescript size={42} />
      <div><p className="eyebrow">Always learning</p><h2>The toolkit changes. The standard doesn&apos;t.</h2></div>
      <p>I&apos;m continuously deepening my backend practice, system design thinking, testing habits, and interface craft—because being useful means staying teachable.</p>
      <Link className="text-link" to="/projects">See the tools in context <IconArrowRight size={18} /></Link>
    </section>
  </PageWrapper>
);
