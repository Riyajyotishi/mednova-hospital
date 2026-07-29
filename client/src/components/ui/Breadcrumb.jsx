import React from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/60 text-xs md:text-sm text-slate-600 shadow-sm mb-6">
      <Link to="/" className="inline-flex items-center gap-1.5 hover:text-primary-600 transition-colors">
        <FaHome className="text-primary-500" />
        <span>Home</span>
      </Link>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <FaChevronRight className="text-[10px] text-slate-400" />
          {item.link ? (
            <Link to={item.link} className="hover:text-primary-600 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-primary-600">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
