import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  IconArrowUp,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMail,
  IconMenu2,
  IconMoon,
  IconSun,
  IconX,
} from '@tabler/icons-react';
import { portfolioConfig } from '../store/portfolioData';

const navigation = [
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Journey', to: '/experience' },
  { label: 'Toolkit', to: '/skills' },
];

type Theme = 'dark' | 'light';

export const Layout = ({ children }: { children: ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark',
  );
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="nav-wrap">
          <Link className="brand" to="/" aria-label="Kehinde Razaq, home">
            <span className="brand-mark">KR</span>
            <span className="brand-copy">
              <strong>Kehinde Razaq</strong>
              <small>Full-stack developer</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-resume" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">
              Résumé <IconDownload size={14} />
            </a>
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>
            <Link className="button button--small nav-cta" to="/contact">
              Start a project <IconArrowUpRight size={16} />
            </Link>
            <button
              className="icon-button menu-toggle"
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <IconX size={21} /> : <IconMenu2 size={21} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ y: 22 }}
              animate={{ y: 0 }}
              exit={{ y: 22 }}
            >
              <p className="eyebrow">Explore</p>
              {[{ label: 'Home', to: '/' }, ...navigation, { label: 'Contact', to: '/contact' }].map(
                (item, index) => (
                  <NavLink key={item.to} to={item.to}>
                    <span>0{index + 1}</span>
                    {item.label}
                    <IconArrowUpRight size={22} />
                  </NavLink>
                ),
              )}
              <a href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">
                <span>07</span>
                Résumé
                <IconDownload size={22} />
              </a>
            </motion.nav>
            <div className="mobile-menu__footer">
              <span>{portfolioConfig.location}</span>
              <a href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-lead">
            <p className="eyebrow">Have something in mind?</p>
            <Link to="/contact">
              Let&apos;s make it real.
              <IconArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="footer-meta">
            <div className="footer-status"><i /> {portfolioConfig.availability}</div>
            <div className="social-links" aria-label="Social links">
              <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <IconBrandGithub size={20} />
              </a>
              <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <IconBrandLinkedin size={20} />
              </a>
              <a href={`mailto:${portfolioConfig.email}`} aria-label="Email Kehinde">
                <IconMail size={20} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Kehinde Razaq</span>
            <a href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">Download résumé</a>
            <span>Designed &amp; built in the UK</span>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top <IconArrowUp size={15} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
