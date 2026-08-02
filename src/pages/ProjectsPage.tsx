import { IconArrowRight, IconExternalLink } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/PageWrapper';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { curatedProjects } from '../store/portfolioData';

export const ProjectsPage = () => {
  const visualProjects = curatedProjects.filter((project) => project.image);
  const archiveProjects = curatedProjects.filter((project) => !project.image);

  return (
    <PageWrapper
      eyebrow="Selected product stories"
      title="See the work in motion."
      subtitle="A closer look at the products, screens, and user journeys I shaped—from the experience people touch to the systems working behind it."
      number="01"
    >
      <div className="showcase-intro">
        <p>These are not repository cards. Each feature is presented as a product story—with the interface, the core journey, my contribution, and a path into the working platform.</p>
        <span><i /> Screen-led case studies</span>
      </div>

      <div className="project-showcase-list">
        {visualProjects.map((project, index) => (
          <div key={project.id}>
            <ProjectShowcase project={project} position={index} />
          </div>
        ))}
      </div>

      <section className="project-archive" aria-labelledby="project-archive-title">
        <div className="project-archive__heading">
          <p className="eyebrow"><span>More work</span> Experiments &amp; builds</p>
          <h2 id="project-archive-title">The wider archive.</h2>
          <p>Focused products that sharpened specific parts of my frontend, product, and interaction practice.</p>
        </div>
        <div className="project-archive__list">
          {archiveProjects.map((project) => (
            <article className="project-archive__row" key={project.id}>
              <span>{project.index}</span>
              <div>
                <small>{project.kicker} · {project.year}</small>
                <h3>{project.displayName}</h3>
              </div>
              <p>{project.description}</p>
              <div className="project-archive__actions">
                <Link to={`/project/${project.id}`} aria-label={`Read ${project.displayName} case study`}><IconArrowRight size={20} /></Link>
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open live ${project.displayName}`}><IconExternalLink size={19} /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};
