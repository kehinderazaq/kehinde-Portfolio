'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 520, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setBig(Boolean((event.target as HTMLElement | null)?.closest('a, button, summary, select, input, textarea, label')));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  if (!enabled) return null;
  return <motion.div className="cursor" aria-hidden="true" style={{ x: sx, y: sy }} animate={{ scale: big ? 2.8 : 1 }} transition={{ duration: 0.25 }} />;
};
