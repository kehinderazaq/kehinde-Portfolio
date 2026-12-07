'use client';

import { useMemo, useState } from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { ProjectIndex } from '../components/ProjectIndex';
import { curatedProjects } from '../store/portfolioData';

export const ProjectsPage = () => {
  const categories = useMemo(() => ['All', ...Array.from(new Set(curatedProjects.map((p) => p.category)))], []);
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? curatedProjects : curatedProjects.filter((p) => p.category === filter);

  return (
    <PageWrapper
      eyebrow="Selected work"
      title="Work I have built."
      subtitle="Products shipped with teams and on my own. Open one for the details."
    >
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button key={category} type="button" className="chip" aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <ProjectIndex projects={shown} />
    </PageWrapper>
  );
};
