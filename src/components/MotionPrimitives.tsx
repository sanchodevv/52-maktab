import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { EASE_OUT, cardHoverSpring } from '../utils/motion';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({ children, delay = 0, y = 44, className, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  stagger?: number;
}

export function StaggerGrid({ children, stagger = 0.09, className, ...rest }: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  hoverable?: boolean;
  hoverY?: number;
}

export function StaggerItem({
  children,
  hoverable = true,
  hoverY = -9,
  className,
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 38, scale: 0.96 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: EASE_OUT },
        },
      }}
      whileHover={hoverable ? { y: hoverY, scale: 1.02, transition: cardHoverSpring } : undefined}
      whileTap={hoverable ? { scale: 0.98 } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  hoverY?: number;
}

export function MotionCard({ children, delay = 0, hoverY = -8, className, ...rest }: MotionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.62, delay, ease: EASE_OUT }}
      whileHover={{ y: hoverY, scale: 1.015, transition: cardHoverSpring }}
      whileTap={{ scale: 0.985 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.988 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.99 }}
      transition={{ duration: 0.42, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
