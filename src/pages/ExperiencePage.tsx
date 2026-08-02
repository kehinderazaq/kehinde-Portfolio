import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IconArrowUpRight, IconDownload } from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { portfolioConfig } from '../store/portfolioData';

export const ExperiencePage = () => (
  <PageWrapper
    eyebrow="Professional journey"
    title="Growing through the work."
    subtitle="A timeline shaped by startup teams, real product requirements, shared codebases, and a deliberate expansion from frontend craft into backend engineering."
    number="04"
  >
    <section className="timeline-intro">
      <p className="eyebrow">2021 — now</p>
      <p>Every role added a new layer: first strong web foundations, then product collaboration, then broader ownership across the stack.</p>
    </section>
    <a className="experience-download" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">
      <span><small>Full career document</small><strong>Download Kehinde&apos;s résumé</strong></span>
      <IconDownload size={22} />
    </a>
    <div className="experience-timeline">
      {portfolioConfig.experience.map((experience, index) => (
        <motion.article
          key={experience.id}
          className="experience-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: index * 0.06 }}
        >
          <div className="experience-item__marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
          <div className="experience-item__date"><span>{experience.period}</span><small>{experience.dates}</small></div>
          <div className="experience-item__main">
            <p>{experience.company}</p>
            <h2>{experience.title}</h2>
            <div className="tag-list">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <p className="experience-item__copy">{experience.desc}</p>
          <Link to={`/experience/${experience.id}`} aria-label={`Read more about ${experience.title} at ${experience.company}`}>
            <IconArrowUpRight size={23} />
          </Link>
        </motion.article>
      ))}
    </div>
  </PageWrapper>
);
