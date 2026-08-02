import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageWrapper } from '../components/PageWrapper';
import { ProjectCard } from '../components/ProjectCard';
import { curatedProjects, type ProjectCategory } from '../store/portfolioData';

type Filter = 'All' | ProjectCategory;
const filters: Filter[] = ['All', 'Product', 'Commerce', 'Platform'];

export const ProjectsPage = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const projects = useMemo(
    () => filter === 'All' ? curatedProjects : curatedProjects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <PageWrapper
      eyebrow="Project archive"
      title="Work with a reason."
      subtitle="Products, experiments, and focused interface work—each one shaped around a real user journey rather than a stack of features."
      number="01"
    >
      <div className="work-toolbar">
        <div className="filter-group" role="group" aria-label="Filter projects by category">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              className={filter === option ? 'filter-button filter-button--active' : 'filter-button'}
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
            >
              {option}
              <span>{option === 'All' ? curatedProjects.length : curatedProjects.filter((project) => project.category === option).length}</span>
            </button>
          ))}
        </div>
        <p><strong>{projects.length}</strong> projects in view</p>
      </div>

      <motion.div className="project-grid" layout>
        <AnimatePresence mode="popLayout">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </PageWrapper>
  );
};
