import { Link } from 'react-router-dom';
import { IconArrowLeft } from '@tabler/icons-react';

export const NotFoundPage = () => (
  <section className="empty-state empty-state--404">
    <span className="empty-state__number" aria-hidden="true">404</span>
    <p className="eyebrow">Wrong turn</p>
    <h1>This page took the day off.</h1>
    <p>The good work is still exactly where you left it.</p>
    <Link className="button" to="/"><IconArrowLeft size={18} /> Back home</Link>
  </section>
);
