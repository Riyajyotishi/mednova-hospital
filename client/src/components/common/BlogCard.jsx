import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaArrowRight } from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';

export default function BlogCard({ blog }) {
  return (
    <GlassCard className="flex flex-col justify-between h-full group border border-slate-100 hover:border-primary-200">
      <div>
        <div className="relative rounded-2xl overflow-hidden aspect-[16/10] mb-5 bg-slate-100">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-sora font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            {blog.category}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
          <span>{blog.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><FaClock className="text-[10px]" /> {blog.readTime}</span>
        </div>

        <Link to={`/blog/${blog.id}`} className="block group-hover:text-primary-600 transition-colors">
          <h3 className="text-lg font-bold font-sora text-slate-900 leading-snug mb-3">
            {blog.title}
          </h3>
        </Link>

        <p className="text-xs text-slate-600 leading-relaxed mb-6 line-clamp-3">
          {blog.excerpt}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src={blog.authorAvatar} alt={blog.author} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
          <div>
            <p className="text-xs font-semibold text-slate-800 font-sora">{blog.author}</p>
            <p className="text-[10px] text-slate-400">{blog.authorRole}</p>
          </div>
        </div>

        <Link
          to={`/blog/${blog.id}`}
          className="w-8 h-8 rounded-full bg-slate-100 hover:bg-primary-500 hover:text-white text-slate-600 flex items-center justify-center transition-colors"
        >
          <FaArrowRight className="text-xs" />
        </Link>
      </div>
    </GlassCard>
  );
}
