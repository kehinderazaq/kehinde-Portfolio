'use client';

import Link from 'next/link';
import { IconArrowLeft } from '@tabler/icons-react';

export const NotFoundPage = () => (
  <section className="wrap empty">
    <p className="mono">404</p>
    <h1 className="display">This page is not here.</h1>
    <p className="lede">The good work is still where you left it.</p>
    <Link className="btn" href="/"><IconArrowLeft size={18} /> Back home</Link>
  </section>
);
