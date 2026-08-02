import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
  title: string;
  eyebrow: string;
  subtitle?: string;
  number?: string;
}

export const PageWrapper = ({ children, title, eyebrow, subtitle, number }: PageWrapperProps) => (
  <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <p className="eyebrow">
            {number && <span>{number}</span>}
            {eyebrow}
          </p>
          <motion.h1
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>
        </div>
        {subtitle && <p className="page-hero__intro">{subtitle}</p>}
      </div>
    </section>
    <div className="container page-content">{children}</div>
  </motion.div>
);
