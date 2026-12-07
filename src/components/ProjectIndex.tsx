'use client';

import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { IconArrowUpRight } from '@tabler/icons-react';
import type { Project } from '../store/portfolioData';

export const ProjectIndex = ({ projects }: { projects: Project[] }) => {
  const [active, setActive] = useState<Project | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 28 });
  const y = useSpring(my, { stiffness: 220, damping: 28 });

  return (
    <div
      className="pindex"
      onMouseMove={(event) => {
        mx.set(event.clientX + 28);
        my.set(event.clientY - 110);
      }}
      onMouseLeave={() => setActive(null)}
    >
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/project/${project.id}`}
          className="prow"
          onMouseEnter={() => setActive(project)}
          onFocus={() => setActive(project)}
          onBlur={() => setActive(null)}
        >
          {project.image ? <img className="prow-thumb" src={project.image} alt="" width={96} height={60} loading="lazy" /> : <span className="prow-thumb" aria-hidden="true" />}
          <span className="prow-name">{project.displayName}</span>
          <span className="prow-kicker">{project.kicker}</span>
          <span className="prow-cat">{project.category}</span>
          <span className="prow-year">{project.year}</span>
          <IconArrowUpRight size={22} aria-hidden="true" />
        </Link>
      ))}
      {active && (
        <motion.div className="preview" style={{ x, y }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} aria-hidden="true">
          {active.image ? <img src={active.image} alt="" /> : <div className="preview-fallback">{active.displayName}</div>}
        </motion.div>
      )}
    </div>
  );
};
