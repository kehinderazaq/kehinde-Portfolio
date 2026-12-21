'use client';

import Link from 'next/link';
import { IconArrowUpRight, IconDownload } from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { Portrait } from '../components/Portrait';
import { Reveal } from '../components/Reveal';
import { portfolioConfig } from '../store/portfolioData';

const values = [
  ['Stay curious', 'Good products start with better questions. I like understanding the real problem before reaching for code.'],
  ['Make it legible', 'In an interface or a codebase, clarity creates speed. I write for the next person who has to understand it.'],
  ['Care about edges', 'Empty states, keyboard flows, error handling and responsive details are part of the product.'],
  ['Ship and learn', 'Progress comes from putting careful work in front of people, listening, and improving.'],
];

export const AboutPage = () => (
  <PageWrapper
    eyebrow="About"
    title="A full-stack developer with a backend core."
    subtitle="My core is the backend: C# and .NET Core services, secure REST APIs and PostgreSQL. I also build the React front end, so one person can take a feature all the way through."
  >
    <Reveal>
      <p className="ab-statement">
        I stayed in software because it turns an <em>unclear idea</em> into something people can <em>use and trust</em>.
      </p>
    </Reveal>

    <div className="ab-bento">
      <Reveal className="ab-cell ab-id">
        <Portrait />
      </Reveal>

      <Reveal delay={0.06} className="ab-cell ab-story">
        <div className="ab-card">
          <span className="mono">The path</span>
          <p>My path began with front-end engineering at AltSchool Africa and grew through product teams, where I learned to work across requirements, reusable interfaces, APIs and shared codebases.</p>
          <p>That mix shapes how I build: I care about what happens behind the interface, how the interface communicates it, and whether the whole thing genuinely helps.</p>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="ab-cell ab-now">
        <div className="ab-card">
          <span className="mono"><i className="status-dot" /> Right now</span>
          <h3>Full-Stack Engineer at Konvato</h3>
          <p>Freelancing on n8n automations and brochure websites, and studying for an MSc in Computer Science and Technology at Ulster University. I am open to my next role as well as new projects.</p>
        </div>
      </Reveal>

      <Reveal delay={0.18} className="ab-cell ab-lang">
        <div className="ab-card">
          <span className="mono">Languages</span>
          <ul>
            {portfolioConfig.languages.map((language) => (
              <li key={language.name}><b>{language.name}</b><small>{language.level}</small></li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.24} className="ab-cell ab-cta">
        <div className="ab-card ab-card--light">
          <h3>Hiring? Here is the short version.</h3>
          <div className="row-actions">
            <a className="btn" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">Résumé <IconDownload size={18} /></a>
            <Link className="btn btn--ghost" href="/experience">My journey <IconArrowUpRight size={18} /></Link>
          </div>
        </div>
      </Reveal>
    </div>

    <h2 className="display block-title">Principles</h2>
    <div className="ab-values">
      {values.map(([title, copy], index) => (
        <Reveal key={title} delay={index * 0.06}>
          <article className="ab-value"><h3>{title}</h3><p>{copy}</p></article>
        </Reveal>
      ))}
    </div>

    <h2 className="display block-title">Education</h2>
    <div className="ab-edu">
      {portfolioConfig.education.map((education) => (
        <Reveal key={education.school}>
          <div className="ab-edu-item">
            <span className="mono">{education.status} · {education.period}</span>
            <h3>{education.school}</h3>
            <p>{education.degree}{education.campus ? ` · ${education.campus}` : ''}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </PageWrapper>
);
