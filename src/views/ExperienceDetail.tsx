'use client';

import Link from 'next/link';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { portfolioConfig } from '../store/portfolioData';

export const ExperienceDetail = ({ id }: { id: string }) => {
  const jobs = portfolioConfig.experience;
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    return (
      <section className="wrap empty">
        <p className="mono">404 / Role not found</p>
        <h1 className="display">That role is not here.</h1>
        <Link className="btn" href="/experience"><IconArrowLeft size={18} /> Back to journey</Link>
      </section>
    );
  }

  const next = jobs[(jobs.findIndex((item) => item.id === job.id) + 1) % jobs.length];

  return (
    <article className="page">
      <header className="wrap detail-hero">
        <Link className="back mono" href="/experience"><IconArrowLeft size={16} /> Journey</Link>
        <p className="mono" style={{ marginBottom: 16 }}>{job.dates}</p>
        <h1 className="display" style={{ fontSize: 'clamp(3rem, 10vw, 9rem)' }}>{job.company}</h1>
        <dl className="detail-meta">
          <div><dt className="mono">Role</dt><dd>{job.title}</dd></div>
          <div><dt className="mono">Period</dt><dd>{job.dates}</dd></div>
          <div style={{ gridColumn: 'span 2' }}><dt className="mono">Focus</dt><dd className="tags" style={{ marginTop: 10 }}>{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</dd></div>
        </dl>
      </header>
      <div className="wrap">
        <div className="split">
          <p className="mono">The role</p>
          <div className="prose"><h2>{job.desc}</h2></div>
        </div>
        <h2 className="display block-title">Areas of focus</h2>
        <div className="list">
          {job.focus.map((item, i) => <div key={item}><span className="mono">0{i + 1}</span><h3 style={{ gridColumn: '2 / -1' }}>{item}</h3></div>)}
        </div>
        <h2 className="display block-title">Selected impact</h2>
        <div className="list">
          {job.achievements.map((item, i) => <div key={item}><span className="mono">0{i + 1}</span><p style={{ gridColumn: '2 / -1', color: 'var(--text)', fontSize: '1.15rem' }}>{item}</p></div>)}
        </div>
        <Link className="next" href={`/experience/${next.id}`} style={{ marginTop: 'clamp(64px, 9vw, 120px)' }}>
          <span><span className="mono">Next role</span><strong>{next.company}</strong></span>
          <IconArrowRight size={44} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
