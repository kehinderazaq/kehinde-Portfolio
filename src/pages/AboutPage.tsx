import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IconArrowRight, IconArrowUpRight, IconBrandGithub, IconDownload, IconMapPin, IconSchool, IconSparkles } from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { portfolioConfig } from '../store/portfolioData';

const values = [
  ['01', 'Stay curious', 'Good products start with better questions. I like understanding the real problem before reaching for code.'],
  ['02', 'Make it legible', 'In an interface or a codebase, clarity creates speed. I optimise for the next person who needs to understand it.'],
  ['03', 'Care about edges', 'Empty states, keyboard flows, error handling, and responsive details are part of the product—not an afterthought.'],
  ['04', 'Ship and learn', 'Progress comes from putting thoughtful work in front of people, listening closely, and improving with evidence.'],
];

export const AboutPage = () => (
  <PageWrapper
    eyebrow="About me"
    title="A full-stack developer with a designer’s eye."
    subtitle="I connect product thinking, expressive frontend craft and dependable backend engineering."
    number="02"
  >
    <section className="about-intro-grid">
      <motion.div
        className="identity-card"
        initial={{ opacity: 0, rotate: -2, y: 20 }}
        animate={{ opacity: 1, rotate: 0, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="identity-card__top"><span>Based in the UK</span><IconSparkles size={22} /></div>
        <div className="identity-card__monogram" aria-hidden="true">KR</div>
        <div className="identity-card__bottom">
          <strong>{portfolioConfig.name}</strong>
          <span>{portfolioConfig.role}</span>
        </div>
      </motion.div>

      <div className="about-story">
        <p className="eyebrow">My perspective</p>
        <h2>I didn&apos;t get into software just to move pixels or data.</h2>
        <p className="about-story__lead">
          I stayed because it lets me turn an unclear idea into something real—something a person can use, understand, and trust.
        </p>
        <p>
          My path began with front-end engineering at AltSchool Africa and grew through product teams where I learned to work across requirements, reusable interfaces, APIs and shared codebases. Today, I build C# and .NET services at Konvato while studying for an MSc in Computer Science and Technology at Ulster University.
        </p>
        <p>
          That mix shapes how I build: I care about what happens behind the interface, how the interface communicates it, and whether the whole thing genuinely helps.
        </p>
        <div className="about-story__links">
          <Link className="button" to="/experience">See my journey <IconArrowRight size={18} /></Link>
          <a className="button button--secondary" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">
            Download résumé <IconDownload size={18} />
          </a>
          <a className="text-link" href={portfolioConfig.socials.github} target="_blank" rel="noreferrer">
            <IconBrandGithub size={18} /> Follow the code
          </a>
        </div>
      </div>
    </section>

    <section className="about-values">
      <div className="section-heading section-heading--split">
        <div><p className="eyebrow">How I work</p><h2>Principles, not<br /><em>posturing.</em></h2></div>
        <p className="section-heading__aside">A few ideas I return to when the brief is messy, the deadline is real, and the product has to work.</p>
      </div>
      <div className="values-list">
        {values.map(([number, title, copy]) => (
          <article key={number}>
            <span>{number}</span><h3>{title}</h3><p>{copy}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="education-section">
      <div className="section-heading section-heading--split">
        <div><p className="eyebrow">Education</p><h2>Learning with<br /><em>purpose.</em></h2></div>
        <p className="section-heading__aside">Formal computer-science foundations, now deepening through postgraduate study in the United Kingdom.</p>
      </div>
      <div className="education-layout">
        <div className="education-grid">
          {portfolioConfig.education.map((education) => (
            <article key={education.school}>
              <div><IconSchool size={23} /><span>{education.status}</span></div>
              <p>{education.period}</p>
              <h3>{education.school}</h3>
              {education.campus && <small>{education.campus}</small>}
              <strong>{education.degree}</strong>
            </article>
          ))}
        </div>
        <aside className="language-card">
          <p className="eyebrow">Languages</p>
          {portfolioConfig.languages.map((language) => (
            <div key={language.name}><strong>{language.name}</strong><span>{language.level}</span></div>
          ))}
        </aside>
      </div>
    </section>

    <section className="now-card">
      <div>
        <p className="eyebrow">Right now</p>
        <h2>Building deeper on both sides of the stack.</h2>
      </div>
      <div className="now-card__body">
        <p>Currently building dependable .NET services, advancing my postgraduate computer-science study, and finding better ways to connect product intent to technical decisions.</p>
        <div className="now-card__meta">
          <span><IconMapPin size={17} /> {portfolioConfig.location}</span>
          <span><i /> {portfolioConfig.availability}</span>
        </div>
        <Link className="text-link" to="/contact">Work with me <IconArrowUpRight size={18} /></Link>
      </div>
    </section>
  </PageWrapper>
);
