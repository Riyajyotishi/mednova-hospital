import React from 'react';
import { motion } from 'framer-motion';
import Breadcrumb from '../ui/Breadcrumb';

export default function PageBanner({
  badge,
  title,
  highlight,
  subtitle,
  breadcrumbItems = [],
  image
}) {
  return (
    <div className="relative pt-32 pb-20 md:pt-40 md:pb-28 gradient-bg-mesh overflow-hidden border-b border-slate-200/60">
      {/* Background glow subtle elements */}
      <div className="absolute top-10 left-1/3 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-5 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumb items={breadcrumbItems} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            {badge && (
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-sora font-semibold tracking-wider uppercase bg-primary-50 text-primary-600 border border-primary-100 shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse"></span>
                {badge}
              </span>
            )}

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-sora tracking-tight text-slate-900 leading-[1.15]">
              {title} {highlight && <span className="gradient-text">{highlight}</span>}
            </h1>

            {subtitle && (
              <p className="mt-5 text-base md:text-xl font-normal text-slate-600 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>

          {image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden glass-card p-2 shadow-2xl border border-white">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
