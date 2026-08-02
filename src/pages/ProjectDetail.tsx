import { Link, useParams } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import {
  IconArrowLeft,
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
} from '@tabler/icons-react';
import { ProjectArtwork } from '../components/ProjectCard';
import { curatedProjects } from '../store/portfolioData';

export const ProjectDetail = () => {
  const { name } = useParams();
  const project = curatedProjects.find(
    (item) => item.id.toLowerCase() === name?.toLowerCase() || item.name.toLowerCase() === name?.toLowerCase(),
  );

  if (!project) {
    return (
      <section className="empty-state">
        <p className="eyebrow">404 / Project not found</p>
        <h1>That project has moved—or never existed.</h1>
        <Link className="button" to="/projects"><IconArrowLeft size={18} /> Back to projects</Link>
      </section>
    );
  }

  const currentIndex = curatedProjects.findIndex((item) => item.id === project.id);
  const nextProject = curatedProjects[(currentIndex + 1) % curatedProjects.length];

  return (
    <article className="detail-page project-detail" style={{ '--project-accent': project.accent } as CSSProperties}>
      <header className="project-detail__hero">
        <div className="container">
          <Link className="back-link" to="/projects"><IconArrowLeft size={17} /> All projects</Link>
          <div className="project-detail__headline">
            <div>
              <p className="eyebrow">{project.index} / {project.kicker}</p>
              <h1>{project.displayName}</h1>
            </div>
            <p>{project.buildNote}</p>
          </div>
          <div className="project-detail__artwork"><ProjectArtwork project={project} /></div>
        </div>
      </header>

      <div className="container detail-layout project-detail__layout">
        <main>
          <section className="detail-lead">
            <p className="eyebrow">The product</p>
            <p>{project.description}</p>
          </section>
          <section className="detail-section">
            <p className="eyebrow">What I built</p>
            <div className="focus-list">
              {project.contribution.map((item, index) => (
                <div key={item}><span>0{index + 1}</span><h2>{item}</h2></div>
              ))}
            </div>
          </section>
          {project.image && (
            <section className="detail-section product-walkthrough">
              <div className="product-walkthrough__heading">
                <p className="eyebrow">Inside the experience</p>
                <h2>One platform.<br />Three closer views.</h2>
              </div>
              <div className="product-storyboard">
                {project.contribution.map((item, index) => (
                  <motion.article
                    key={item}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                  >
                    <div className={`product-storyboard__crop product-storyboard__crop--${index + 1}`}>
                      <img src={project.image} alt="" loading="lazy" />
                    </div>
                    <span>0{index + 1}</span>
                    <h3>{item}</h3>
                  </motion.article>
                ))}
              </div>
            </section>
          )}
          <section className="detail-section project-reflection">
            <p className="eyebrow">Build perspective</p>
            <blockquote>{project.buildNote}</blockquote>
            <p>The work brings together product hierarchy, responsive behavior, reusable components, and the details needed to make the core journey easy to understand.</p>
          </section>
        </main>
        <aside className="detail-aside">
          <small>Year</small><strong>{project.year}</strong>
          <small>Category</small><strong>{project.category}</strong>
          <small>Primary language</small><strong>{project.language}</strong>
          <small>Built with</small>
          <div className="tag-list">{project.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
          <div className="detail-aside__actions">
            {project.liveUrl && (
              <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
                View live site <IconExternalLink size={17} />
              </a>
            )}
            <a className="button button--secondary" href={project.html_url} target="_blank" rel="noreferrer">
              Source on GitHub <IconBrandGithub size={17} />
            </a>
          </div>
        </aside>
      </div>

      <Link className="next-project" to={`/project/${nextProject.id}`}>
        <span><small>Next project</small><strong>{nextProject.displayName}</strong></span><IconArrowRight size={26} />
      </Link>
    </article>
  );
};
