import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({
  badge = 'MEDNOVA HEALTHCARE',
  title,
  highlightText,
  subtitle,
  align = 'center',
  className = '',
  light = false
}) {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignmentClasses[align]} ${className}`}
    >
      {badge && (
        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm ${
          light 
            ? 'bg-white/10 text-cyan-300 border border-white/20 backdrop-blur-md'
            : 'bg-primary-50 text-primary-600 border border-primary-100'
        }`}>
          <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse"></span>
          {badge}
        </span>
      )}

      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold font-sora tracking-tight leading-tight ${
        light ? 'text-white' : 'text-slate-900'
      }`}>
        {title}{' '}
        {highlightText && (
          <span className="gradient-text drop-shadow-sm">{highlightText}</span>
        )}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-base md:text-lg font-normal leading-relaxed ${
          light ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
