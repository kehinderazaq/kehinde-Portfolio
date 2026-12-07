'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
  title: string;
  eyebrow: string;
  subtitle?: string;
}

export const PageWrapper = ({ children, title, eyebrow, subtitle }: PageWrapperProps) => (
  <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <header className="page-head wrap">
      <p className="mono">{eyebrow}</p>
      <motion.h1
        className="display"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}
      </motion.h1>
      {subtitle && <p className="lede">{subtitle}</p>}
    </header>
    <div className="wrap page-body">{children}</div>
  </motion.div>
);
