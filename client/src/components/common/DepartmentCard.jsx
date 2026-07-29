import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeartbeat, 
  FaBrain, 
  FaDna, 
  FaBone, 
  FaBaby, 
  FaRobot, 
  FaArrowRight, 
  FaCheckCircle 
} from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';

const iconMap = {
  FaHeartbeat: FaHeartbeat,
  FaBrain: FaBrain,
  FaDna: FaDna,
  FaBone: FaBone,
  FaBaby: FaBaby,
  FaRobot: FaRobot
};

export default function DepartmentCard({ department }) {
  const IconComponent = iconMap[department.icon] || FaHeartbeat;

  return (
    <GlassCard className="flex flex-col justify-between h-full group border border-slate-100 hover:border-secondary-300">
      <div>
        {/* Top Icon & Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-500 to-secondary-500 text-white flex items-center justify-center text-2xl shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
            <IconComponent />
          </div>
          {department.badge && (
            <span className="text-[10px] font-sora font-semibold uppercase tracking-wider bg-secondary-50 text-secondary-600 px-3 py-1 rounded-full border border-secondary-100">
              {department.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold font-sora text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
          {department.name}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          {department.shortDesc}
        </p>

        {/* Key Services Pill List */}
        {department.keyServices && (
          <div className="space-y-2 mb-6">
            {department.keyServices.slice(0, 3).map((service, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                <FaCheckCircle className="text-secondary-500 flex-shrink-0" />
                <span className="truncate">{service}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Link */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">Head: {department.headDoctor}</span>
        <Link
          to={`/departments`}
          className="text-xs font-sora font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
        >
          Explore Department <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </GlassCard>
  );
}
