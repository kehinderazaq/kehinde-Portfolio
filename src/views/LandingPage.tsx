'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState, type MouseEvent } from 'react';
import { IconArrowUpRight, IconDownload } from '@tabler/icons-react';
import { ProjectIndex } from '../components/ProjectIndex';
import { Reveal } from '../components/Reveal';
import { ShotStrip, TextTicker } from '../components/Marquee';
import { curatedProjects, portfolioConfig } from '../store/portfolioData';

const stats = [
  { value: '25%', label: 'faster PostgreSQL queries', where: 'Konvato' },
  { value: '5+', label: 'server-side features and secure REST APIs', where: 'Konvato' },
  { value: '15%', label: 'shorter deployment cycles', where: 'Konvato' },
  { value: '30%', label: 'faster app performance', where: 'Fanful' },
];

const layers = [
  {
    id: 'backend', tag: 'Back', title: 'Backends that stay up under pressure',
    copy: 'I design secure C# and .NET Core services and RESTful APIs with clear contracts, so the front end, the data and the business rules all line up.',
    points: ['Secure RESTful APIs with authentication and validation built in', 'Microservice-style server features designed to scale'],
    proof: [['4', 'core components refactored at Konvato'], ['10%', 'lower infrastructure costs at Konvato']],
    tools: ['C#', '.NET Core', 'ASP.NET Core', 'REST API design', 'Microservices', 'Authentication'],
  },
  {
    id: 'data', tag: 'Data', title: 'Data that answers fast and stays clean',
    copy: 'Slow queries quietly kill products. I shape PostgreSQL schemas and tune the queries behind them so pages and APIs respond quickly as the data grows.',
    points: ['Schema design that models the real business', 'Query profiling and optimisation on complex reports', 'Data flows that stay consistent between API and interface'],
    proof: [['1.2s', 'cut from page loads at Weddn']],
    tools: ['PostgreSQL', 'Relational schema design', 'Query optimisation'],
  },
  {
    id: 'interface', tag: 'Front', title: 'Interfaces people trust on first click',
    copy: 'I build fast, accessible React products where every state is designed: loading, empty, error and success. The result feels finished, not assembled.',
    points: ['12+ front-end features built at Fanful across three app tracks', 'Responsive, accessible and cross-browser by default', 'Live REST data flows for 5,000+ active users at Fanful'],
    proof: [['20%', 'faster page loads at Fanful'], ['20+', 'reusable components at Weddn']],
    tools: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Chakra UI', 'Accessibility'],
  },
  {
    id: 'ai', tag: 'AI', title: 'AI and automation that remove manual work',
    copy: 'I build n8n workflows and AI agents that handle enquiries, move data between tools and run on schedule. I also use AI in my own development, with every change reviewed.',
    points: ['n8n pipelines with webhooks, API nodes, cron triggers and error handling', 'AI agents with tool calling, memory and RAG over a knowledge base', 'Data synced across databases, spreadsheets, CRMs and payment gateways', 'Prompt engineering and AI-assisted refactoring, always reviewed by me'],
    proof: [],
    tools: ['n8n', 'AI agents', 'RAG', 'Tool calling', 'LLM APIs', 'Prompt engineering'],
  },
  {
    id: 'quality', tag: 'Ship', title: 'Tested, reviewed, then shipped',
    copy: 'I treat testing as part of building, not a last step. Bugs are traced to the root cause, behaviour is proven with tests, and releases are small enough to trust.',
    points: ['Playwright tests that follow real guest journeys across Chromium, Firefox and WebKit', 'Accessibility, speed and search checks before release, then smoke tests on the live site', 'AI-assisted test generation, with every test read and checked by me', 'Complex bugs diagnosed to root cause; peer reviews and sprint planning that cut technical debt'],
    proof: [['90%+', 'test coverage at Fanful']],
    tools: ['Playwright', 'Visual regression', 'axe-core', 'Lighthouse', 'CI/CD', 'Git / GitHub', 'Agile / Scrum'],
  },
];

const StackSection = () => {
  const [active, setActive] = useState(0);
  const layer = layers[active];
  return (
    <div className="stack">
      <div className="stack-visual" aria-hidden="true">
        <div className="stack-glow" />
        <div className="stack-slabs">
          {layers.map((item, index) => (
            <motion.div
              key={item.id}
              className={`slab${index === active ? ' on' : ''}`}
              animate={{ y: index === active ? -14 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onMouseEnter={() => setActive(index)}
            >
              <span className="mono">{item.tag}</span>
              <i /><i /><i />
            </motion.div>
          ))}
        </div>
        <svg className="stack-line" viewBox="0 0 2 100" preserveAspectRatio="none"><line x1="1" y1="0" x2="1" y2="100" /></svg>
      </div>

      <div className="stack-body">
        <div className="stack-tabs" role="tablist" aria-label="How I work across the stack">
          {layers.map((item, index) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={index === active}
              className={`stack-tab${index === active ? ' on' : ''}`}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="display">{item.title}</span>
              <IconArrowUpRight size={22} stroke={1.5} />
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={layer.id}
            className="stack-detail"
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="stack-copy">{layer.copy}</p>
            {layer.proof.length > 0 && <div className="stack-proof">{layer.proof.map(([value, label]) => <div key={label}><b className="display">{value}</b><small>{label}</small></div>)}</div>}
            <ul>{layer.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="stack-chips">{layer.tools.map((tool) => <span key={tool} className="mono">{tool}</span>)}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const rise = { hidden: { y: '110%' }, visible: { y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } } };

const spotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

export const LandingPage = () => (
  <>
    <section className="hero-wrap" onMouseMove={spotlight}>
      <div className="hero wrap">
        <div className="hero-top">
          <p className="mono">Portfolio — {new Date().getFullYear()}</p>
          <p className="mono"><span className="status-dot" />{portfolioConfig.availability}</p>
        </div>
        <motion.h1 initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }} aria-label="Kehinde Razaq">
          <span className="line"><motion.span style={{ display: 'block' }} variants={rise}>Kehinde</motion.span></span>
          <span className="line"><motion.span style={{ display: 'block' }} variants={rise}>Razaq</motion.span></span>
        </motion.h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-tag">Full-stack developer. <em>I build full products, end to end: the backend first, then the interface, plus the automations that run behind them.</em></p>
            <div className="hero-actions">
              <Link className="btn" href="/projects">View work <IconArrowUpRight size={18} /></Link>
              <a className="btn btn--ghost" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">Résumé <IconDownload size={18} /></a>
            </div>
          </div>
          <dl className="spec">
            <div><dt>Now</dt><dd>{portfolioConfig.experience[0].title} at {portfolioConfig.experience[0].company}</dd></div>
            <div><dt>Stack</dt><dd>C#, .NET, PostgreSQL, React, TypeScript, n8n</dd></div>
            <div><dt>Based</dt><dd>{portfolioConfig.location} · remote or hybrid</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <ShotStrip projects={curatedProjects} />

    <section className="section wrap" id="work">
      <Reveal>
        <div className="section-head">
          <h2 className="display">Selected work</h2>
          <Link className="link-arrow" href="/projects">All projects <IconArrowUpRight size={18} /></Link>
        </div>
      </Reveal>
      <ProjectIndex projects={curatedProjects.slice(0, 4)} />
    </section>

    <TextTicker items={['C#', '.NET', 'PostgreSQL', 'REST APIs', 'React', 'TypeScript', 'n8n', 'AI agents', 'Supabase', 'Stripe']} />

    <section className="section wrap">
      <Reveal>
        <div className="stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
              <small className="mono">{stat.where}</small>
            </div>
          ))}
        </div>
      </Reveal>
    </section>

    <section className="section wrap" style={{ paddingTop: 0 }}>
      <Reveal><div className="section-head"><h2 className="display">How I work<br /><em>across the stack.</em></h2></div></Reveal>
      <Reveal><p className="stack-lede">Most developers are strong on one layer. I own the whole path, from the database and the API, through to the interface and a tested release. At Konvato, I built the complete Beneficiary feature that way.</p></Reveal>
      <StackSection />
    </section>
  </>
);
