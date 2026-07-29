import React from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:from-primary-600 hover:to-primary-700',
  secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white shadow-lg shadow-secondary-500/25 hover:shadow-secondary-500/40',
  outline: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 hover:border-primary-600',
  glass: 'glass-panel text-slate-800 hover:bg-white/90 hover:shadow-glass border border-white/80',
  danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/25 hover:from-red-600 hover:to-red-700',
  dark: 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20',
  ghost: 'text-slate-700 hover:bg-slate-100 hover:text-primary-600'
};

const sizes = {
  sm: 'px-3.5 py-1.5 text-xs font-medium rounded-xl',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-2xl',
  lg: 'px-7 py-3.5 text-base font-semibold rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-sora tracking-wide transition-all duration-300 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="text-lg flex-shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="text-lg flex-shrink-0" />}
    </motion.button>
  );
}
