import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IconArrowUpRight, IconBrandGithub, IconExternalLink } from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import type { Project } from '../store/portfolioData';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const ProjectArtwork = ({ project }: { project: Project }) => (
  <div className="project-artwork" style={{ '--project-accent': project.accent } as CSSProperties}>
    {project.image ? (
      <img src={project.image} alt={`Preview of ${project.displayName}`} loading="lazy" />
    ) : (
      <div className="project-artwork__fallback" aria-hidden="true">
        <span>{project.index}</span>
        <strong>{project.displayName.slice(0, 2).toUpperCase()}</strong>
        <div className="project-artwork__line" />
        <small>{project.category} / {project.year}</small>
      </div>
    )}
    <div className="project-artwork__glow" />
  </div>
);

export const ProjectCard = ({ project, featured = false }: { project: Project; featured?: boolean }) => (
  <motion.article
    variants={reveal}
    className={`project-card ${featured ? 'project-card--featured' : ''}`}
    style={{ '--project-accent': project.accent } as CSSProperties}
  >
    <Link className="project-card__media" to={`/project/${project.id}`} aria-label={`Read ${project.displayName} case study`}>
      <ProjectArtwork project={project} />
    </Link>
    <div className="project-card__body">
      <div className="project-card__meta">
        <span>{project.index} / {project.kicker}</span>
        <span>{project.year}</span>
      </div>
      <Link className="project-card__title" to={`/project/${project.id}`}>
        <h3>{project.displayName}</h3>
        <IconArrowUpRight size={featured ? 30 : 24} aria-hidden="true" />
      </Link>
      <p>{project.description}</p>
      <div className="project-card__footer">
        <div className="tag-list">
          {project.topics.slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}
        </div>
        <div className="project-card__links">
          <a href={project.html_url} target="_blank" rel="noreferrer" aria-label={`${project.displayName} on GitHub`}>
            <IconBrandGithub size={18} />
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open live ${project.displayName}`}>
              <IconExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.article>
);
