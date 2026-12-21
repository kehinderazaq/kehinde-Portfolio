'use client';

import Link from 'next/link';
import { IconArrowUpRight } from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { portfolioConfig } from '../store/portfolioData';

export const ExperiencePage = () => (
  <PageWrapper
    eyebrow="Journey"
    title="Roles and the impact of each."
    subtitle="From front-end foundations to full-stack products. Open a role for the detail."
  >
    <div className="timeline">
      {portfolioConfig.experience.map((job) => (
        <Link key={job.id} href={`/experience/${job.id}`} className="trow">
          <span className="mono">{job.dates}</span>
          <h2>{job.company}<small>{job.title}</small></h2>
          <div>
            <p>{job.desc}</p>
            <div className="tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <IconArrowUpRight size={22} aria-hidden="true" />
        </Link>
      ))}
    </div>
  </PageWrapper>
);
