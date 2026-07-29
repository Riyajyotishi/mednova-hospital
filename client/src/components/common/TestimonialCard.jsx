import React from 'react';
import { FaStar, FaQuoteLeft, FaPlay } from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';

export default function TestimonialCard({ testimonial }) {
  return (
    <GlassCard className="flex flex-col justify-between h-full relative overflow-hidden p-7 border border-slate-100">
      <FaQuoteLeft className="text-4xl text-primary-100 absolute top-5 right-5 pointer-events-none" />

      <div>
        {/* Rating Stars */}
        <div className="flex items-center gap-1 text-amber-400 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <FaStar key={i} className="text-sm" />
          ))}
        </div>

        {/* Treatment Pill */}
        <span className="inline-block text-[11px] font-sora font-semibold uppercase text-secondary-600 bg-secondary-50 px-3 py-1 rounded-full mb-4">
          {testimonial.treatment}
        </span>

        {/* Review Quote */}
        <p className="text-sm text-slate-700 leading-relaxed italic mb-6">
          "{testimonial.review}"
        </p>
      </div>

      {/* Patient Avatar & Info */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={testimonial.photo}
            alt={testimonial.patientName}
            className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div>
            <h4 className="text-sm font-bold font-sora text-slate-900">{testimonial.patientName}</h4>
            <p className="text-xs text-slate-500">{testimonial.age} yrs • {testimonial.location}</p>
          </div>
        </div>

        {testimonial.videoDuration && (
          <button
            onClick={() => alert(`Playing video story for ${testimonial.patientName}`)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-primary-600 text-white text-[11px] font-sora font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <FaPlay className="text-[9px]" /> {testimonial.videoDuration}
          </button>
        )}
      </div>
    </GlassCard>
  );
}
