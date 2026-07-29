import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaCalendarAlt } from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function PackageCard({ pkg }) {
  const navigate = useNavigate();

  return (
    <GlassCard
      className={`flex flex-col justify-between h-full relative p-8 border ${
        pkg.popular
          ? 'border-primary-500 ring-2 ring-primary-500/20 shadow-2xl bg-gradient-to-b from-white via-primary-50/20 to-white'
          : 'border-slate-100 hover:border-slate-300'
      }`}
    >
      {pkg.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white text-[11px] font-sora font-extrabold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
          {pkg.badge || 'Most Requested'}
        </div>
      )}

      <div>
        <div className="mb-4">
          <span className="text-xs font-sora font-semibold uppercase tracking-wider text-secondary-600">
            {pkg.badge}
          </span>
          <h3 className="text-2xl font-bold font-sora text-slate-900 mt-1">{pkg.name}</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-6">
          {pkg.tagline}
        </p>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-slate-100">
          <span className="text-4xl font-extrabold font-sora text-primary-600 tracking-tight">{pkg.price}</span>
          {pkg.originalPrice && (
            <span className="text-sm text-slate-400 line-through font-semibold">{pkg.originalPrice}</span>
          )}
          <span className="text-xs text-slate-500 ml-auto">All-Inclusive</span>
        </div>

        {/* Feature Checkmarks */}
        <div className="space-y-3 mb-8">
          {pkg.features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
              <FaCheckCircle className="text-secondary-500 text-sm mt-0.5 flex-shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant={pkg.popular ? 'primary' : 'outline'}
        fullWidth
        icon={FaCalendarAlt}
        onClick={() => navigate(`/appointment?package=${encodeURIComponent(pkg.name)}`)}
      >
        Book Package Now
      </Button>
    </GlassCard>
  );
}
