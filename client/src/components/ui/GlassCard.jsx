import React from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  dark = false,
  padding = 'p-6 md:p-8',
  onClick,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={hoverEffect ? { y: -6, transition: { duration: 0.25 } } : undefined}
      onClick={onClick}
      className={`rounded-3xl transition-all duration-300 ${
        dark
          ? 'glass-dark text-white border-white/10 shadow-2xl'
          : 'glass-card text-slate-800 border-white/80 shadow-card-soft'
      } ${padding} ${hoverEffect ? 'hover:shadow-glass-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
