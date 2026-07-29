import React from 'react';
import { Link } from 'react-router-dom';
import { FaMicrochip, FaClock, FaCheckDouble, FaArrowRight } from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';

export default function TreatmentCard({ treatment }) {
  return (
    <GlassCard className="flex flex-col justify-between h-full group border border-slate-100 hover:border-primary-300">
      <div>
        <div className="relative rounded-2xl overflow-hidden aspect-video mb-5 bg-slate-100">
          <img
            src={treatment.image}
            alt={treatment.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-sora font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            {treatment.category}
          </div>
        </div>

        <h3 className="text-xl font-bold font-sora text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
          {treatment.title}
        </h3>

        <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
          {treatment.shortDesc}
        </p>

        <div className="space-y-2 py-3 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <FaMicrochip className="text-primary-500 flex-shrink-0" />
            <span className="truncate font-medium"><strong className="text-slate-800">Tech:</strong> {treatment.technology}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaClock className="text-secondary-500 flex-shrink-0" />
            <span className="truncate font-medium"><strong className="text-slate-800">Recovery:</strong> {treatment.recoveryTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckDouble className="text-emerald-500 flex-shrink-0" />
            <span className="font-semibold text-emerald-600">Success Rate: {treatment.successRate}</span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
          {treatment.departmentName}
        </span>
        <Link
          to={`/treatments`}
          className="text-xs font-sora font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
        >
          View Treatment Details <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </GlassCard>
  );
}
