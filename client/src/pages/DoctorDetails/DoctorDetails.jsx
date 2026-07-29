import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Breadcrumb from '../../components/ui/Breadcrumb';
import DoctorCard from '../../components/common/DoctorCard';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import SectionTitle from '../../components/ui/SectionTitle';
import CTABanner from '../../components/common/CTABanner';
import { doctors } from '../../data/doctors';
import { 
  FaStar, 
  FaUserCheck, 
  FaGraduationCap, 
  FaAward, 
  FaCalendarAlt, 
  FaClock, 
  FaMapMarkerAlt, 
  FaCheckCircle,
  FaShieldAlt
} from 'react-icons/fa';

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const doctor = doctors.find((d) => d.id === id) || doctors[0];

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedSlot, setSelectedSlot] = useState(doctor.timeSlots[0] || '');

  const relatedDoctors = doctors.filter((d) => d.departmentId === doctor.departmentId && d.id !== doctor.id);

  const handleBookSlot = () => {
    navigate(`/appointment?doctor=${doctor.id}&date=${encodeURIComponent(selectedDate)}&time=${encodeURIComponent(selectedSlot)}`);
  };

  return (
    <div className="pt-28 pb-20 gradient-bg-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Doctors', link: '/doctors' }, { label: doctor.name }]} />

        {/* Doctor Main Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-10 rounded-4xl border border-white/80 shadow-2xl mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Avatar */}
            <div className="lg:col-span-4 relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/4] bg-slate-100 shadow-xl border-4 border-white">
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-sora font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <FaUserCheck className="text-secondary-400" /> Verified Chief
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-sora font-semibold uppercase tracking-wider bg-primary-50 text-primary-600 border border-primary-100">
                  {doctor.departmentName}
                </span>
                <span className="px-3.5 py-1 rounded-full text-xs font-sora font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200">
                  ● {doctor.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold font-sora text-slate-900">{doctor.name}</h1>
              <p className="text-sm font-semibold text-slate-500">{doctor.title}</p>

              {/* Rating & Location Row */}
              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 pt-2 border-y border-slate-100 py-3">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <FaStar className="text-amber-400 text-sm" />
                  <span>{doctor.rating}</span>
                  <span className="text-slate-400 font-normal">({doctor.reviewsCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FaShieldAlt className="text-primary-500" />
                  <span>{doctor.experienceYears}+ Years Experience</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-secondary-500" />
                  <span>{doctor.location}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                {doctor.bio}
              </p>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Consultation Fee</span>
                  <span className="text-2xl font-extrabold font-sora text-primary-600">{doctor.fee}</span>
                </div>
                <Button variant="primary" icon={FaCalendarAlt} onClick={handleBookSlot}>
                  Quick Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Tabs & Slot Selection Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left Detailed Tabs */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview & Bio' },
                { id: 'education', label: 'Education & Credentials' },
                { id: 'specialization', label: 'Specializations' },
                { id: 'achievements', label: 'Awards & Papers' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-sora font-semibold transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30'
                      : 'glass-panel text-slate-600 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <GlassCard className="p-8 border border-slate-100 min-h-[300px]">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold font-sora text-slate-900">Clinical Philosophy</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doctor.bio}
                  </p>
                  <h4 className="text-sm font-bold font-sora text-slate-800 pt-4">Available Days</h4>
                  <div className="flex items-center gap-2">
                    {doctor.availableDays.map((day) => (
                      <span key={day} className="px-3 py-1 bg-primary-50 text-primary-600 rounded-xl font-sora text-xs font-semibold">
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold font-sora text-slate-900 flex items-center gap-2">
                    <FaGraduationCap className="text-primary-500" /> Academic Qualifications
                  </h3>
                  <ul className="space-y-3">
                    {doctor.education.map((edu, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs text-slate-700 p-3 bg-white rounded-xl border border-slate-100">
                        <FaCheckCircle className="text-secondary-500 mt-0.5 flex-shrink-0" />
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specialization' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold font-sora text-slate-900">Core Clinical Competencies</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {doctor.specialization.map((spec, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-slate-100 text-xs font-semibold text-slate-800 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary-500"></span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold font-sora text-slate-900 flex items-center gap-2">
                    <FaAward className="text-amber-500" /> Key Honors & Publications
                  </h3>
                  <ul className="space-y-3">
                    {doctor.achievements.map((ach, idx) => (
                      <li key={idx} className="p-3 bg-white rounded-xl border border-slate-100 text-xs text-slate-700 font-medium">
                        🏆 {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right Live Slot Booking Widget */}
          <div className="lg:col-span-4">
            <GlassCard className="p-6 border border-slate-100 shadow-xl space-y-6 sticky top-28">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-sora text-slate-900">Select Slot</h3>
                  <p className="text-xs text-slate-400">Instant Appointment Booking</p>
                </div>
                <FaClock className="text-primary-500 text-xl" />
              </div>

              {/* Date Options */}
              <div>
                <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Select Day</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Today', 'Tomorrow', 'Day After'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setSelectedDate(d)}
                      className={`py-2 rounded-xl text-xs font-sora font-semibold border transition-all ${
                        selectedDate === d
                          ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Available Time Slots</label>
                <div className="grid grid-cols-2 gap-2">
                  {doctor.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-sora font-semibold border transition-all text-center ${
                        selectedSlot === slot
                          ? 'bg-secondary-500 text-white border-secondary-500 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-primary-50 rounded-2xl border border-primary-100 text-xs text-primary-800 space-y-1">
                <p><strong>Selected Date:</strong> {selectedDate}</p>
                <p><strong>Time Slot:</strong> {selectedSlot}</p>
                <p><strong>Consultation Fee:</strong> {doctor.fee}</p>
              </div>

              <Button variant="primary" fullWidth size="lg" icon={FaCalendarAlt} onClick={handleBookSlot}>
                Confirm & Proceed
              </Button>
            </GlassCard>
          </div>
        </div>

        {/* Related Doctors */}
        {relatedDoctors.length > 0 && (
          <div className="pt-12">
            <SectionTitle
              align="left"
              badge="SAME SPECIALTY"
              title="Related Doctors in"
              highlightText={doctor.departmentName}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
