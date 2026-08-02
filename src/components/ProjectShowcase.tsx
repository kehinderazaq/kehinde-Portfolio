import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import type { Project } from '../store/portfolioData';
import { ProjectArtwork } from './ProjectCard';

const showcaseReveal = {
  hidden: { opacity: 0, y: 42 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const ProjectShowcase = ({ project, position = 0 }: { project: Project; position?: number }) => {
  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'Case study preview';

  return (
    <motion.article
      className={`project-showcase ${position % 2 ? 'project-showcase--reverse' : ''}`}
      style={{ '--project-accent': project.accent } as CSSProperties}
      variants={showcaseReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-90px' }}
    >
      <div className="project-showcase__copy">
        <div className="project-showcase__meta">
          <span>{project.index}</span>
          <p>{project.kicker}</p>
          <small>{project.year}</small>
        </div>

        <div>
          <p className="project-showcase__label"><i /> Featured product</p>
          <h2>{project.displayName}</h2>
          <p className="project-showcase__description">{project.description}</p>
        </div>

        <div className="project-showcase__contributions" aria-label="Project highlights">
          {project.contribution.map((item, index) => (
            <span key={item}><small>0{index + 1}</small>{item}</span>
          ))}
        </div>

        <div className="project-showcase__actions">
          <Link className="button" to={`/project/${project.id}`}>
            Explore case study <IconArrowRight size={18} />
          </Link>
          {project.liveUrl && (
            <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              View live <IconExternalLink size={17} />
            </a>
          )}
          <a className="project-showcase__source" href={project.html_url} target="_blank" rel="noreferrer" aria-label={`${project.displayName} source code on GitHub`}>
            <IconBrandGithub size={18} />
          </a>
        </div>
      </div>

      <Link className="project-showcase__visual" to={`/project/${project.id}`} aria-label={`Explore the ${project.displayName} case study`}>
        <div className="product-window">
          <div className="product-window__bar">
            <span className="product-window__dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="product-window__address">{liveHost}</span>
            <span className="product-window__live"><i /> Live</span>
          </div>
          <div className="product-window__screen">
            <ProjectArtwork project={project} />
          </div>
        </div>
        <span className="project-showcase__hint">Move through the product <IconArrowRight size={16} /></span>
      </Link>
    </motion.article>
  );
};
