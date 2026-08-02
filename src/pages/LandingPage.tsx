import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandReact,
  IconCode,
  IconDatabase,
  IconMapPin,
  IconServer,
  IconSparkles,
} from '@tabler/icons-react';
import { ProjectCard } from '../components/ProjectCard';
import { curatedProjects, portfolioConfig } from '../store/portfolioData';

const containerReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const itemReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

const capabilities = [
  {
    number: '01',
    icon: IconBrandReact,
    title: 'Interfaces with intent',
    copy: 'Responsive, accessible React experiences where hierarchy, motion, and feedback make the product easier to use.',
    tools: 'React · TypeScript · Motion',
  },
  {
    number: '02',
    icon: IconServer,
    title: 'Backends that hold up',
    copy: 'Clear API contracts and pragmatic service architecture built for maintainability, not just the first release.',
    tools: 'C# · .NET · REST APIs',
  },
  {
    number: '03',
    icon: IconDatabase,
    title: 'Product-minded delivery',
    copy: 'Turning requirements into small, testable decisions and staying close to the outcome from idea through launch.',
    tools: 'Git · CI/CD · Collaboration',
  },
];

export const LandingPage = () => {
  const featuredProjects = curatedProjects.filter((project) => project.featured);

  return (
    <>
      <section className="hero">
        <div className="hero-orb hero-orb--one" aria-hidden="true" />
        <div className="hero-orb hero-orb--two" aria-hidden="true" />
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            variants={containerReveal}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-kicker" variants={itemReveal}>
              <span className="availability-dot" />
              {portfolioConfig.availability}
            </motion.div>
            <motion.h1 variants={itemReveal}>
              I build the
              <span>useful,</span>
              <em>beautifully.</em>
            </motion.h1>
            <motion.p className="hero-lede" variants={itemReveal}>
              I&apos;m <strong>Kehinde Razaq</strong>, a software developer turning complex ideas into
              clear, reliable web products—from expressive React interfaces to focused .NET services.
            </motion.p>
            <motion.div className="hero-actions" variants={itemReveal}>
              <Link className="button" to="/projects">
                Explore selected work <IconArrowRight size={18} />
              </Link>
              <a className="text-link" href={portfolioConfig.socials.github} target="_blank" rel="noreferrer">
                <IconBrandGithub size={18} /> GitHub profile
              </a>
            </motion.div>
            <motion.div className="hero-notes" variants={itemReveal}>
              <span><IconMapPin size={16} /> {portfolioConfig.location}</span>
              <span><IconCode size={16} /> Frontend + backend</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-stage"
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Kehinde's development focus: product thinking, interface craft, and reliable systems"
          >
            <div className="hero-stage__grid" aria-hidden="true" />
            <div className="hero-monogram" aria-hidden="true">KR</div>
            <div className="hero-card hero-card--top">
              <span>Now building</span>
              <strong>Useful products</strong>
              <small>with people in mind</small>
            </div>
            <div className="hero-code-card">
              <div className="hero-code-card__top">
                <span><i /> <i /> <i /></span>
                <small>kehinde.ts</small>
              </div>
              <code>
                <span>const</span> craft = {'{'}
                <br />&nbsp;&nbsp;thinking: <em>&apos;clear&apos;</em>,
                <br />&nbsp;&nbsp;details: <em>&apos;considered&apos;</em>,
                <br />&nbsp;&nbsp;delivery: <em>&apos;reliable&apos;</em>
                <br />{'}'};
              </code>
            </div>
            <div className="hero-card hero-card--bottom">
              <IconSparkles size={19} />
              <span><strong>React × .NET</strong><small>One cohesive experience</small></span>
            </div>
            <div className="hero-stage__stamp" aria-hidden="true">UNITED KINGDOM / REMOTE</div>
          </motion.div>

          <a className="hero-scroll" href="#selected-work">
            Scroll to explore <IconArrowDown size={16} />
          </a>
        </div>
      </section>

      <div className="marquee" aria-label="Areas of expertise">
        <div className="marquee__track">
          {[0, 1].map((set) => (
            <div key={set} aria-hidden={set === 1}>
              <span>React</span><i>✦</i><span>TypeScript</span><i>✦</i><span>C# / .NET</span><i>✦</i>
              <span>Product thinking</span><i>✦</i><span>Interface craft</span><i>✦</i><span>APIs</span><i>✦</i>
            </div>
          ))}
        </div>
      </div>

      <section className="section" id="selected-work">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow"><span>01</span> Selected work</p>
              <h2>Built to solve.<br /><em>Designed to feel.</em></h2>
            </div>
            <div className="section-heading__aside">
              <p>A selection of product interfaces spanning hospitality, finance, and digital commerce.</p>
              <Link className="text-link" to="/projects">View all projects <IconArrowUpRight size={18} /></Link>
            </div>
          </div>

          <motion.div
            className="featured-projects"
            variants={containerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {featuredProjects.map((project) => (
              <div className="featured-project" key={project.id}>
                <ProjectCard project={project} featured />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container about-snapshot">
          <div className="about-snapshot__intro">
            <p className="eyebrow"><span>02</span> The person behind the pixels</p>
            <h2>Curious by nature.<br /><em>Intentional by practice.</em></h2>
            <Link className="button button--secondary" to="/about">
              More about Kehinde <IconArrowRight size={18} />
            </Link>
          </div>
          <div className="about-snapshot__body">
            <blockquote>
              “I care about the invisible details—the naming, states, structure, and decisions that make a product feel obvious.”
            </blockquote>
            <div className="principles-grid">
              <div><strong>01</strong><span>Clarity over cleverness</span></div>
              <div><strong>02</strong><span>Craft with a reason</span></div>
              <div><strong>03</strong><span>Own the whole journey</span></div>
              <div><strong>04</strong><span>Keep learning in public</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section capabilities-section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow"><span>03</span> What I bring</p>
              <h2>From idea to<br /><em>working product.</em></h2>
            </div>
            <p className="section-heading__aside">A balanced approach to interface craft, dependable engineering, and thoughtful delivery.</p>
          </div>
          <motion.div
            className="capability-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerReveal}
          >
            {capabilities.map(({ icon: Icon, ...capability }) => (
              <motion.article key={capability.number} variants={itemReveal} className="capability-card">
                <div className="capability-card__top"><span>{capability.number}</span><Icon size={28} /></div>
                <h3>{capability.title}</h3>
                <p>{capability.copy}</p>
                <small>{capability.tools}</small>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section journey-preview">
        <div className="container">
          <div className="journey-preview__heading">
            <p className="eyebrow"><span>04</span> Experience</p>
            <h2>Learning by<br /><em>building for real.</em></h2>
          </div>
          <div className="journey-list">
            {portfolioConfig.experience.slice(0, 3).map((experience, index) => (
              <Link to={`/experience/${experience.id}`} className="journey-row" key={experience.id}>
                <span className="journey-row__number">0{index + 1}</span>
                <span className="journey-row__role"><strong>{experience.title}</strong><small>{experience.company}</small></span>
                <span className="journey-row__date">{experience.dates}</span>
                <IconArrowUpRight size={23} />
              </Link>
            ))}
          </div>
          <Link className="text-link journey-preview__link" to="/experience">
            See the full journey <IconArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section contact-banner-section">
        <div className="container">
          <div className="contact-banner">
            <div className="contact-banner__orb" aria-hidden="true" />
            <p className="eyebrow">Next up</p>
            <h2>Have a good problem<br /><em>worth solving?</em></h2>
            <p>Tell me what you&apos;re building, what&apos;s not working, or where you need another thoughtful pair of hands.</p>
            <Link className="button button--dark" to="/contact">Let&apos;s talk <IconArrowUpRight size={19} /></Link>
          </div>
        </div>
      </section>
    </>
  );
};
