import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { FaHome, FaSearch, FaStethoscope, FaPhoneAlt, FaHospitalSymbol } from 'react-icons/fa';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center gradient-bg-mesh relative overflow-hidden">
      <div className="max-w-2xl w-full mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-10 md:p-14 border border-white/80 shadow-2xl space-y-6">
            <div className="relative inline-block">
              <span className="text-8xl md:text-9xl font-extrabold font-sora gradient-text block tracking-tighter">
                404
              </span>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-white rounded-2xl shadow-lg border border-slate-100 text-primary-600 text-2xl">
                <FaStethoscope />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl md:text-3xl font-extrabold font-sora text-slate-900">
                Medical Route Not Found
              </h1>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                The page or medical record you are searching for might have been moved, renamed, or is temporarily unavailable.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button variant="primary" icon={FaHome} onClick={() => navigate('/')}>
                Back to MedNova Home
              </Button>
              <Button variant="outline" icon={FaPhoneAlt} onClick={() => navigate('/contact')}>
                Contact Emergency Desk
              </Button>
            </div>

            {/* Quick Links */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-600">
              <Link to="/about" className="hover:text-primary-600 font-medium">About Hospital</Link>
              <Link to="/doctors" className="hover:text-primary-600 font-medium">Find Doctors</Link>
              <Link to="/departments" className="hover:text-primary-600 font-medium">Departments</Link>
              <Link to="/appointment" className="hover:text-primary-600 font-medium">Book Appointment</Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
