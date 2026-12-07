'use client';

import Link from 'next/link';
import type { Project } from '../store/portfolioData';

export const TextTicker = ({ items }: { items: string[] }) => (
  <div className="ticker" aria-hidden="true">
    <div className="ticker-track">
      {[0, 1].map((set) => (
        <div key={set}>
          {items.map((item) => <span key={`${set}-${item}`}>{item}<i>/</i></span>)}
        </div>
      ))}
    </div>
  </div>
);

export const ShotStrip = ({ projects }: { projects: Project[] }) => {
  const shots = projects.filter((project) => project.image);
  return (
    <div className="strip" aria-label="Project screenshots">
      <div className="strip-track">
        {[0, 1].map((set) => (
          <div key={set} aria-hidden={set === 1}>
            {shots.map((project) => (
              <Link key={`${set}-${project.id}`} href={`/project/${project.id}`} className="strip-item" tabIndex={set === 1 ? -1 : undefined}>
                <img src={project.image ?? ''} alt={set === 0 ? `${project.displayName} screenshot` : ''} width={1440} height={900} loading="lazy" />
                <span className="mono">{project.displayName}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
