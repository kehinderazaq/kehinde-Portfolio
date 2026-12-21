'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMail, IconPhone,
  IconMoon,
  IconSun,
  IconX,
} from '@tabler/icons-react';
import { Cursor } from './Cursor';
import { curatedProjects, portfolioConfig } from '../store/portfolioData';

const routes = [
  { to: '/', label: 'Home', note: 'Start here' },
  { to: '/projects', label: 'Work', note: `${curatedProjects.length} selected projects` },
  { to: '/notes', label: 'Notes', note: 'Short write-ups' },
  { to: '/about', label: 'About', note: 'Background and education' },
  { to: '/experience', label: 'Journey', note: 'Roles and impact' },
  { to: '/skills', label: 'Toolkit', note: 'Tools and process' },
  { to: '/contact', label: 'Contact', note: 'Offer a role or start a project' },
];

// The menu is only in the HTML once opened, so these pages need a link search engines can see.
const footerRoutes = routes.filter((route) => ['/about', '/experience', '/skills', '/notes'].includes(route.to));

const sectionFor = (path: string) => {
  if (path === '/') return routes[0];
  if (path.startsWith('/project')) return routes[1];
  return routes.find((route) => route.to !== '/' && path.startsWith(route.to)) ?? routes[0];
};

type Theme = 'dark' | 'light';

const readTime = () =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' }).format(new Date());

const Mark = () => <span className="brand-mark" aria-hidden="true" />;

export const Layout = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState(0);
  const [time, setTime] = useState('');
  const [theme, setTheme] = useState<Theme>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const pathname = usePathname() ?? '/';
  const raw = useMotionValue(0);
  const progress = useSpring(raw, { stiffness: 130, damping: 30, restDelta: 0.001 });
  const section = sectionFor(pathname);
  const panelRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Next.js does not scroll when a link points at the page you are already on.
  const topIfHere = (to: string) => {
    if (to === pathname) window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    setTime(readTime());
    const timer = window.setInterval(() => setTime(readTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.localStorage.getItem('portfolio-theme') === 'light') setTheme('light');
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme, themeReady]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      raw.set(value);
      setPct(Math.round(value * 100));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [raw]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName ?? '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (event.key === 'Escape') {
        setOpen((v) => {
          if (v) openBtnRef.current?.focus();
          return false;
        });
      } else if (event.key.toLowerCase() === 'm' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        setOpen((v) => !v);
      } else if (event.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Cursor />

      <header className="site-header">
        <Link className="brand" href="/" aria-label="Kehinde Razaq Full-stack developer, home" onClick={() => topIfHere('/')}>
          <Mark />
          <span className="brand-text">
            <strong>Kehinde Razaq</strong>{' '}
            <small>Full-stack developer</small>
          </span>
        </Link>
        <p className="mono header-section" aria-live="polite">
          <b suppressHydrationWarning>{section.label}</b>
        </p>
        <div className="header-actions">
          <button
            className="round-btn"
            type="button"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
          </button>
          <button
            ref={openBtnRef}
            className="menu-btn"
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <span className="menu-lines" aria-hidden="true"><i /><i /></span>
            Menu <kbd>M</kbd>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="menu-scrim"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
            <motion.aside
              key="panel"
              ref={panelRef}
              className="menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="menu-top">
                <span className="mono">Menu</span>
                <button ref={closeBtnRef} className="round-btn" type="button" onClick={() => { close(); openBtnRef.current?.focus(); }} aria-label="Close menu">
                  <IconX size={18} />
                </button>
              </div>

              <nav className="menu-nav" aria-label="Primary">
                {routes.map((route, i) => {
                  const active = route.to === '/' ? pathname === '/' : section.to === route.to;
                  return (
                    <motion.div
                      key={route.to}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.045, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link href={route.to} className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={() => { close(); topIfHere(route.to); }}>
                        <span className="menu-label">{route.label}</span>
                        <span className="menu-note">{route.note}</span>
                        <IconArrowUpRight size={22} aria-hidden="true" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="menu-work">
                <p className="mono">Selected work</p>
                {curatedProjects.map((project) => (
                  <Link key={project.id} href={`/project/${project.id}`} onClick={close} className="menu-proj">
                    {project.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={project.image} alt="" width={52} height={33} loading="lazy" />
                    ) : (
                      <span className="menu-thumb" />
                    )}
                    <span>{project.displayName}</span>
                    <small className="mono">{project.year}</small>
                  </Link>
                ))}
              </div>

              <div className="menu-foot">
                <a className="btn menu-cv" href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">
                  Download résumé <IconDownload size={18} />
                </a>
                <div className="menu-links">
                  <a href={`mailto:${portfolioConfig.email}`} aria-label="Email"><IconMail size={18} /></a>
                  <a href={portfolioConfig.phoneHref} aria-label="Call"><IconPhone size={18} /></a>
                  <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><IconBrandGithub size={18} /></a>
                  <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconBrandLinkedin size={18} /></a>
                  <p className="mono">UK {time}</p>
                </div>
                <p className="menu-status"><i aria-hidden="true" />{portfolioConfig.availability}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="rail" aria-hidden="true"><motion.i style={{ scaleY: progress }} /></div>
      <p className="pct" aria-hidden="true">{pct > 0 && `${String(pct).padStart(3, '0')}%`}</p>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <Link className="footer-cta" href="/contact">Let&apos;s talk.</Link>
          <nav className="footer-nav mono" aria-label="Footer">
            {footerRoutes.map((route) => (
              <Link key={route.to} href={route.to} onClick={() => topIfHere(route.to)}>{route.label}</Link>
            ))}
          </nav>
          <div className="footer-row">
            <span className="mono">© {new Date().getFullYear()} Kehinde Razaq</span>
            <div className="socials mono">
              <a href={portfolioConfig.socials.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={portfolioConfig.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${portfolioConfig.email}`}>Email</a>
              <a href={portfolioConfig.phoneHref}>{portfolioConfig.phone}</a>
              <a href="/Kehinde-Razaq-CV.pdf" download="Kehinde-Razaq-CV.pdf">Résumé</a>
            </div>
            <button className="mono" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
