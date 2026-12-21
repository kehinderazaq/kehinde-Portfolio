'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { IconArrowLeft, IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { curatedProjects } from '../store/portfolioData';

export const ProjectDetail = ({ name }: { name: string }) => {
  const frameRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);
  const project = curatedProjects.find(
    (item) => item.id.toLowerCase() === name?.toLowerCase() || item.name.toLowerCase() === name?.toLowerCase(),
  );

  if (!project) {
    return (
      <section className="wrap empty">
        <p className="mono">404 / Project not found</p>
        <h1 className="display">That project is not here.</h1>
        <Link className="btn" href="/projects"><IconArrowLeft size={18} /> Back to work</Link>
      </section>
    );
  }

  const index = curatedProjects.findIndex((item) => item.id === project.id);
  const next = curatedProjects[(index + 1) % curatedProjects.length];

  return (
    <article className="page">
      <header className="wrap detail-hero">
        <Link className="back mono" href="/projects"><IconArrowLeft size={16} /> All work</Link>
        <p className="mono" style={{ marginBottom: 16 }}>{project.kicker}</p>
        <h1 className="display">{project.displayName}</h1>
        <dl className="detail-meta">
          <div><dt className="mono">Year</dt><dd>{project.year}</dd></div>
          <div><dt className="mono">Category</dt><dd>{project.category}</dd></div>
          <div><dt className="mono">Built with</dt><dd>{project.topics.join(', ')}</dd></div>
          <div>
            <dt className="mono">Links</dt>
            <dd style={{ display: 'grid', gap: 6 }}>
              {project.liveUrl && <a className="link-arrow" href={project.liveUrl} target="_blank" rel="noreferrer" style={{ width: 'max-content' }}>Live site <IconArrowUpRight size={16} /></a>}
              {!project.liveUrl && <span style={{ color: 'var(--muted)' }}>Not public yet</span>}
            </dd>
          </div>
        </dl>
      </header>

      <div className="wrap">
        <figure className="frame" ref={frameRef}>
          <div className="frame-bar" aria-hidden="true"><i /><i /><i /></div>
          {project.image
            ? <div className="frame-img"><motion.img style={{ y: imgY, scale: 1.06 }} src={project.image} alt={`${project.displayName} screenshot`} width={1440} height={900} /></div>
            : <div className="frame-empty" aria-hidden="true">{project.displayName}</div>}
        </figure>

        <div className="split">
          <div>
            <p className="mono">Overview</p>
          </div>
          <div className="prose">
            <h2>{project.description}</h2>
            <p>{project.problem}</p>
          </div>
        </div>

        <h2 className="display block-title">What I built</h2>
        <div className="list">
          {project.contribution.map((item, i) => (
            <div key={item}><span className="mono">0{i + 1}</span><h3>{item}</h3></div>
          ))}
        </div>

        <h2 className="display block-title">The result</h2>
        <div className="list">
          {project.result.map((item, i) => (
            <div key={item}><span className="mono">0{i + 1}</span><h3>{item}</h3></div>
          ))}
        </div>

        <Link className="next" href={`/project/${next.id}`} style={{ marginTop: 'clamp(64px, 9vw, 120px)' }}>
          <span><span className="mono">Next project</span><strong>{next.displayName}</strong></span>
          <IconArrowRight size={44} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
