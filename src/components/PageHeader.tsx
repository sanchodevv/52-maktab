import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { EASE_OUT } from '../utils/motion';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  crumb: string;
}

export default function PageHeader({ eyebrow, title, accent, description, crumb }: PageHeaderProps) {
  return (
    <section className="page-hero">
      <motion.div
        className="page-hero__deco"
        aria-hidden
        initial={{ opacity: 0, scale: 0.85, x: 30 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.7, ease: EASE_OUT },
          scale: { duration: 0.7, ease: EASE_OUT },
          x: { duration: 0.7, ease: EASE_OUT },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
        }}
      >
        52
      </motion.div>
      <div className="container page-hero__inner">
        <motion.nav
          className="breadcrumb"
          aria-label="Breadcrumb"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <Link to="/">Bosh sahifa</Link>
          <ChevronRight size={14} />
          <span>{crumb}</span>
        </motion.nav>

        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
        >
          {eyebrow}
        </motion.div>
        <motion.h1
          className="page-hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.12, ease: EASE_OUT }}
        >
          {title} {accent && <em>{accent}</em>}
        </motion.h1>
        <motion.p
          className="page-hero__desc"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
