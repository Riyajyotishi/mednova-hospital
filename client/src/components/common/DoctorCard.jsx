import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaStar, FaUserCheck, FaCalendarAlt, FaChevronRight } from 'react-icons/fa';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <GlassCard className="group flex flex-col justify-between h-full p-6 relative overflow-hidden border border-slate-100 hover:border-primary-200">
      <div>
        {/* Doctor Image & Badge Header */}
        <div className="relative mb-5 rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-slate-900/75 backdrop-blur-md text-white text-[11px] font-sora font-semibold px-3 py-1 rounded-full flex items-center gap-1 border border-white/20">
            <FaUserCheck className="text-secondary-400" /> Verified Specialist
          </div>

          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-sm">
            <FaStar className="text-amber-400" /> {doctor.rating}
            <span className="text-[10px] text-slate-500 font-normal">({doctor.reviewsCount})</span>
          </div>
        </div>

        {/* Department Badge */}
        <span className="inline-block text-[11px] font-sora font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full mb-2">
          {doctor.departmentName}
        </span>

        {/* Doctor Name & Title */}
        <Link to={`/doctors/${doctor.id}`} className="block group-hover:text-primary-600 transition-colors">
          <h3 className="text-xl font-bold font-sora text-slate-900 leading-tight">
            {doctor.name}
          </h3>
        </Link>
        <p className="text-xs text-slate-500 mt-1 font-medium line-clamp-1">{doctor.title}</p>

        {/* Stats Row */}
        <div className="flex items-center justify-between mt-4 py-3 border-y border-slate-100 text-xs text-slate-600">
          <div>
            <span className="block text-[10px] text-slate-400 uppercase font-semibold">Experience</span>
            <span className="font-bold text-slate-800">{doctor.experienceYears}+ Years</span>
          </div>
          <div className="text-right">
            <span className="block text-[10px] text-slate-400 uppercase font-semibold">Consultation</span>
            <span className="font-bold text-primary-600">{doctor.fee}</span>
          </div>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="mt-5 space-y-2">
        <Button
          variant="primary"
          size="sm"
          fullWidth
          icon={FaCalendarAlt}
          onClick={() => navigate(`/appointment?doctor=${doctor.id}`)}
        >
          Book Appointment
        </Button>
        <Link
          to={`/doctors/${doctor.id}`}
          className="w-full py-2 text-center text-xs font-sora font-semibold text-slate-600 hover:text-primary-600 flex items-center justify-center gap-1 transition-colors"
        >
          View Full Profile <FaChevronRight className="text-[10px]" />
        </Link>
      </div>
    </GlassCard>
  );
}
